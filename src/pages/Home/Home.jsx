import { useEffect, useMemo, useState } from "react";
import Header from "../../components/Header/Header.jsx";
import Summary from "../../components/Summary/Summary.jsx";
import ExpenseForm from "../../components/ExpenseForm/ExpenseForm.jsx";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import ExpenseCard from "../../components/ExpenseCard/ExpenseCard.jsx";
import styles from "./Home.module.css";

function getLocalDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const today = getLocalDate();
const initialExpenses = [
  { id: "sample-1", title: "Grocery run", amount: 4850, category: "Food", date: today, description: "Weekly fruit, vegetables and pantry essentials" },
  { id: "sample-2", title: "Ride to campus", amount: 780, category: "Transport", date: today, description: "Transport for the morning classes" },
  { id: "sample-3", title: "Monthly internet", amount: 3200, category: "Bills", date: today, description: "Home internet subscription" },
];
const storageKey = "expense-tracker-expenses";
const moneyFormatter = new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 });
const formatMoney = (amount) => moneyFormatter.format(Number(amount) || 0);

function readExpenses() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (!saved) return initialExpenses;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialExpenses;
  } catch {
    return initialExpenses;
  }
}

function Home() {
  const [expenses, setExpenses] = useState(readExpenses);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [expenseToEdit, setExpenseToEdit] = useState(null);

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(expenses)); } catch { /* Storage can be unavailable in private browsing. */ }
  }, [expenses]);

  const visibleExpenses = useMemo(() => expenses
    .filter((expense) => selectedCategory === "All" || expense.category === selectedCategory)
    .filter((expense) => `${expense.title} ${expense.description} ${expense.category}`.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date)), [expenses, searchTerm, selectedCategory]);

  function handleSubmitExpense(values) {
    if (expenseToEdit) {
      setExpenses((current) => current.map((item) => item.id === expenseToEdit.id ? { ...item, ...values } : item));
      setExpenseToEdit(null);
      return;
    }
    setExpenses((current) => [{ ...values, id: crypto.randomUUID() }, ...current]);
  }

  function handleDeleteExpense(id) {
    setExpenses((current) => current.filter((expense) => expense.id !== id));
    if (expenseToEdit?.id === id) setExpenseToEdit(null);
  }

  return (
    <div className={styles.page} id="top">
      <Header />
      <main className={styles.main}>
        <section className={styles.intro}><div><p className={styles.eyebrow}>YOUR PERSONAL FINANCE SPACE</p><h1>Know where it goes<span>.</span></h1><p className={styles.subtitle}>A simple view of your spending, one entry at a time.</p></div><div className={styles.monthBadge}><span aria-hidden="true">◷</span> {new Intl.DateTimeFormat("en-PK", { month: "long", year: "numeric" }).format(new Date())}</div></section>
        <Summary expenses={expenses} formatMoney={formatMoney} />
        <div className={styles.workspace}>
          <aside className={styles.formColumn}><ExpenseForm expenseToEdit={expenseToEdit} onSubmitExpense={handleSubmitExpense} onCancelEdit={() => setExpenseToEdit(null)} /><div className={styles.tip}><span aria-hidden="true">✦</span><div><strong>Small steps add up</strong><p>Tracking helps you make informed choices.</p></div></div></aside>
          <section className={styles.expenseSection} aria-labelledby="expenses-title">
            <div className={styles.listHeader}><div><p className={styles.eyebrow}>YOUR RECORDS</p><h2 id="expenses-title">Recent expenses</h2></div><span className={styles.count}>{visibleExpenses.length} {visibleExpenses.length === 1 ? "entry" : "entries"}</span></div>
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
            <div className={styles.list}>
              {visibleExpenses.length ? visibleExpenses.map((expense) => <ExpenseCard key={expense.id} expense={expense} formatMoney={formatMoney} onEdit={setExpenseToEdit} onDelete={handleDeleteExpense} />) : <div className={styles.empty}><span aria-hidden="true">⌕</span><strong>No expenses found</strong><p>Try another search or category, or add a new expense.</p></div>}
            </div>
            <p className={styles.listFooter}>Your spending, organized in one place <span>✦</span></p>
          </section>
        </div>
        <footer className={styles.footer}>EXPENSE TRACKER <span>·</span> A clearer picture of everyday spending</footer>
      </main>
    </div>
  );
}

export default Home;
