# Need vs. Want Budgeter

A small, browser-based expense tracker for keeping everyday essentials and optional purchases in view. Add an expense, label it as a **Need** or a **Want**, and see your spending totals update immediately.

## Features

- Record an expense name, amount, and category.
- Display amounts in Indian rupees (INR) with Indian number grouping.
- Review separate Needs and Wants lists and totals, plus an overall total.
- View a visual comparison of Needs and Wants spending.
- Remove an expense from the list.
- Switch between dark and light themes. The selected theme is remembered on the current browser.
- Save expenses in browser `localStorage` so they remain available after reloading the page.
- Responsive layout for desktop and mobile screens.

## Requirements

- Node.js and npm
- A modern browser

## Run locally

From the project directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (by default, `http://localhost:5173/`).

## Build and preview

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project structure

```text
src/
  App.jsx
  main.jsx
  styles.css
  components/
    BrandHeader.jsx
    ExpenseForm.jsx
    ExpenseList.jsx
    SpendingOverview.jsx
  pages/
    BudgetPage.jsx
```

- `src/main.jsx` mounts the React application and imports the global stylesheet.
- `src/App.jsx` is the top-level application entry and renders the budget page.
- `src/pages/BudgetPage.jsx` owns expense state, browser storage, totals, and page composition.
- `src/components/BrandHeader.jsx` displays the brand, date, and theme switch.
- `src/components/ExpenseForm.jsx` validates and submits new expenses.
- `src/components/ExpenseList.jsx` displays a category's expenses and supports removal.
- `src/components/SpendingOverview.jsx` displays the summary totals and spending mix.
- `src/styles.css` contains shared styles, theme palettes, and responsive layout rules.

## How to use

1. Enter a short description for the purchase.
2. Enter a positive amount in rupees.
3. Choose **Need** for an essential purchase or **Want** for an optional purchase.
4. Select **Add to your ledger**. The matching list, totals, and spending mix update.
5. Use the **x** button next to an entry to remove it.
6. Use the header's **Light** or **Dark** control to change the appearance.

## Data and privacy

This is a front-end-only application. It has no server, account system, or remote database. Expenses and the selected theme are stored in the browser's local storage on the device and browser where the app is used. Clearing browser site data removes those saved values. Data is not synchronized between devices.

Expense data is stored under `need-want-budgeter-expenses`; the theme preference is stored under `need-want-budgeter-theme`. Each expense contains an ID, name, amount, category (`need` or `want`), and date.

## Technology

- React 19
- Vite 6
- JavaScript (ES modules)
- CSS
- Browser `localStorage`

## Project guide

See [Program and Workflow Guide](./docs/program-and-workflow.pdf) for a printable overview of the app structure, user flow, and expense data lifecycle.
