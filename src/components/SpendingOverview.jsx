import React from "react";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
});

export default function SpendingOverview({ needsTotal, wantsTotal }) {
  const total = needsTotal + wantsTotal;
  const needsShare = total > 0 ? (needsTotal / total) * 100 : 50;

  return (
    <section className="overview" aria-label="Spending summary">
      <article className="summary-card total">
        <span className="summary-label">Your money, accounted for</span>
        <strong className="summary-value">{currency.format(total)}</strong>
        <span className="total-note">Every little choice adds up.</span>
        <span className="total-orbit orbit-one" aria-hidden="true" />
        <span className="total-orbit orbit-two" aria-hidden="true" />
      </article>
      <article className="summary-card needs-summary">
        <span className="summary-label"><span className="dot" aria-hidden="true" /> Needs</span>
        <strong className="summary-value">{currency.format(needsTotal)}</strong>
        <span className="summary-note">The must-haves</span>
      </article>
      <article className="summary-card wants-summary">
        <span className="summary-label"><span className="dot want" aria-hidden="true" /> Wants</span>
        <strong className="summary-value">{currency.format(wantsTotal)}</strong>
        <span className="summary-note">The nice-to-haves</span>
      </article>
      <div className="balance-card" aria-label={`${Math.round(needsShare)} percent needs and ${Math.round(100 - needsShare)} percent wants`}>
        <div className="balance-copy">
          <span className="balance-title">Your spending mix</span>
          <span className="balance-description">A snapshot, not a score.</span>
        </div>
        <div
          className="balance-track"
          role="img"
          aria-label={`Needs ${Math.round(needsShare)} percent, wants ${Math.round(100 - needsShare)} percent`}
        >
          <span className="balance-needs" style={{ width: `${needsShare}%` }} />
          <span className="balance-wants" style={{ width: `${100 - needsShare}%` }} />
        </div>
        <div className="balance-legend">
          <span><i className="legend-dot need-dot" />Needs</span>
          <span><i className="legend-dot want-dot" />Wants</span>
        </div>
      </div>
    </section>
  );
}
