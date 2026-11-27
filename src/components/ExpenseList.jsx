import React from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});
const shortDate = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
});

export default function ExpenseList({ category, expenses, onRemove }) {
  const isNeed = category === "need";
  const entries = expenses.filter((expense) => expense.category === category);
  const total = entries.reduce((sum, expense) => sum + expense.amount, 0);
  const title = isNeed ? "Needs" : "Wants";

  return (
    <section className={`panel list-panel ${isNeed ? "needs-panel" : "wants-panel"}`} aria-labelledby={`${category}-heading`}>
      <header className="list-header">
        <div className="list-title-wrap">
          <span className={`list-icon${isNeed ? "" : " want"}`} aria-hidden="true">
            {isNeed ? "↗" : "♡"}
          </span>
          <div>
            <h2 className="list-heading" id={`${category}-heading`}>{title}</h2>
            <p className="list-caption">{isNeed ? "The everyday essentials" : "The things that spark joy"}</p>
          </div>
        </div>
        <span className="count">
          {entries.length} {entries.length === 1 ? "entry" : "entries"}
        </span>
      </header>

      {entries.length > 0 ? (
        <ul className="expense-list">
          {entries.map((expense) => (
            <li className="expense-row" key={expense.id}>
              <div className="expense-details">
                <p className="expense-name">{expense.name}</p>
                <time className="expense-date" dateTime={expense.date}>
                  {shortDate.format(new Date(`${expense.date}T12:00:00`))}
                </time>
              </div>
              <div className="expense-right">
                <span className="expense-amount">{currency.format(expense.amount)}</span>
                <button
                  className="remove-button"
                  type="button"
                  aria-label={`Remove ${expense.name}`}
                  onClick={() => onRemove(expense.id)}
                >
                  ×
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">{isNeed ? "⌂" : "✳"}</span>
          <strong>No {isNeed ? "needs" : "wants"} just yet</strong>
          <span>
            {isNeed
              ? "The everyday essentials will find a home here."
              : "Little treats and extras will land here."}
          </span>
        </div>
      )}
      <footer className="list-footer">
        <span>{title} total</span>
        <strong>{currency.format(total)}</strong>
      </footer>
    </section>
  );
}
