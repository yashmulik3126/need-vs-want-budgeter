import React from "react";

const today = new Intl.DateTimeFormat(undefined, {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());

export default function BrandHeader({ theme, onToggleTheme }) {
  return (
    <header className="topline">
      <a className="brand" href="/" aria-label="Little Ledger home">
        <span className="brand-mark" aria-hidden="true">
          ↗
        </span>
        <span>little ledger</span>
      </a>
      <div className="header-actions">
        <time className="today">{today}</time>
        <button
          className="theme-toggle"
          type="button"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
          <span>{theme === "dark" ? "Light" : "Dark"}</span>
        </button>
      </div>
    </header>
  );
}
