import React, { useEffect, useState } from "react";
import BrandHeader from "../components/BrandHeader.jsx";
import ExpenseForm from "../components/ExpenseForm.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import SpendingOverview from "../components/SpendingOverview.jsx";

const STORAGE_KEY = "need-want-budgeter-expenses";
const THEME_STORAGE_KEY = "need-want-budgeter-theme";

function readTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  } catch (error) {
    console.error("Could not read the saved theme.", error);
    return "dark";
  }
}

function readExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { expenses: [], error: "" };

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      throw new Error("Saved expenses are not a list.");
    }

    const expenses = parsed.filter(
      (expense) =>
        expense &&
        typeof expense.id === "string" &&
        typeof expense.name === "string" &&
        Number.isFinite(expense.amount) &&
        expense.amount > 0 &&
        (expense.category === "need" || expense.category === "want") &&
        typeof expense.date === "string",
    );

    return { expenses, error: "" };
  } catch (error) {
    console.error("Could not read saved expenses.", error);
    return {
      expenses: [],
      error: "Saved expenses could not be loaded. New entries can still be added.",
    };
  }
}

export default function BudgetPage() {
  const [initialState] = useState(readExpenses);
  const [expenses, setExpenses] = useState(initialState.expenses);
  const [message, setMessage] = useState(initialState.error);
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      "content",
      theme === "dark" ? "#101315" : "#f4f3ef",
    );

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error("Could not save the selected theme.", error);
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
      setMessage("");
    } catch (error) {
      console.error("Could not save expenses.", error);
      setMessage("Changes are visible for this session, but could not be saved on this device.");
    }
  }, [expenses]);

  const needsTotal = expenses
    .filter((expense) => expense.category === "need")
    .reduce((sum, expense) => sum + expense.amount, 0);
  const wantsTotal = expenses
    .filter((expense) => expense.category === "want")
    .reduce((sum, expense) => sum + expense.amount, 0);

  function addExpense(expense) {
    setExpenses((current) => [expense, ...current]);
  }

  function removeExpense(id) {
    setExpenses((current) => current.filter((expense) => expense.id !== id));
  }

  return (
    <main className="page">
      <BrandHeader theme={theme} onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow"><span className="eyebrow-line" /> A mindful money tracker</p>
        <h1 id="page-title">Need <span>vs.</span> Want</h1>
        <p className="intro-copy">
          Money has a way of disappearing into the little things. Keep the essentials and the
          enjoyables in view — no judgement, just a clearer picture.
        </p>
      </section>

      <SpendingOverview needsTotal={needsTotal} wantsTotal={wantsTotal} />

      <section className="workspace" aria-label="Expense tracker">
        <ExpenseForm onAdd={addExpense} message={message} />
        <div className="lists">
          <ExpenseList category="need" expenses={expenses} onRemove={removeExpense} />
          <ExpenseList category="want" expenses={expenses} onRemove={removeExpense} />
        </div>
      </section>
      <footer className="page-footer">
        <span className="footer-spark" aria-hidden="true">✳</span>
        Your money, your story. Take it one day at a time.
      </footer>
    </main>
  );
}
