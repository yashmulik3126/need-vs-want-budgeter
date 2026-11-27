import React from "react";

export default function ExpenseForm({ onAdd, message }) {
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const amount = Number(formData.get("amount"));
    const category = String(formData.get("category"));

    if (!name || !Number.isFinite(amount) || amount <= 0) return;

    onAdd({
      id: crypto.randomUUID(),
      name,
      amount: Math.round(amount * 100) / 100,
      category,
      date: new Date().toISOString().slice(0, 10),
    });
    form.reset();
    form.elements.name.focus();
  }

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <div className="panel-kicker">
        <span className="kicker-icon" aria-hidden="true">✳</span>
        <span>Make it count</span>
      </div>
      <h2 className="panel-heading">Add an expense</h2>
      <p className="panel-subtitle">A little note to your future self: what was it for?</p>

      <div className="field">
        <label htmlFor="expense-name">Expense name</label>
        <input
          id="expense-name"
          name="name"
          type="text"
          maxLength="60"
          placeholder="e.g. Sunday market"
          autoComplete="off"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="expense-amount">Amount</label>
        <div className="amount-wrap">
          <span className="currency-symbol" aria-hidden="true">₹</span>
          <input
            id="expense-amount"
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            inputMode="decimal"
            placeholder="0.00"
            required
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="expense-category">This was a…</label>
        <select id="expense-category" name="category" defaultValue="need">
          <option value="need">Need · something essential</option>
          <option value="want">Want · something lovely</option>
        </select>
      </div>

      <button className="add-button" type="submit">
        <span aria-hidden="true">＋</span> Add to your ledger
      </button>
      <p className="error-message" role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}
