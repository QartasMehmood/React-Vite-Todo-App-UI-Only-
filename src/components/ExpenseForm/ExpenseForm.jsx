import { useEffect, useState } from "react";
import styles from "./ExpenseForm.module.css";

function getLocalDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

const emptyForm = { title: "", amount: "", category: "Food", date: getLocalDate(), description: "" };

function ExpenseForm({ expenseToEdit, onSubmitExpense, onCancelEdit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (expenseToEdit) {
      setForm({ title: expenseToEdit.title, amount: String(expenseToEdit.amount), category: expenseToEdit.category, date: expenseToEdit.date, description: expenseToEdit.description || "" });
    } else {
      setForm({ ...emptyForm, date: getLocalDate() });
    }
  }, [expenseToEdit]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmitExpense({ ...form, amount: Number(form.amount) });
    if (!expenseToEdit) setForm({ ...emptyForm, date: getLocalDate() });
  }

  return (
    <section className={styles.panel} aria-labelledby="expense-form-title">
      <div className={styles.heading}><div><p className={styles.eyebrow}>{expenseToEdit ? "UPDATE YOUR RECORD" : "KEEP TRACK AS YOU GO"}</p><h2 id="expense-form-title">{expenseToEdit ? "Edit expense" : "Add an expense"}</h2></div><span className={styles.plus} aria-hidden="true">{expenseToEdit ? "✎" : "+"}</span></div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor="expense-title">Title</label>
        <input id="expense-title" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Lunch with friends" required maxLength="70" />
        <div className={styles.twoColumns}>
          <div><label htmlFor="expense-amount">Amount (PKR)</label><div className={styles.amountWrap}><span>Rs</span><input id="expense-amount" name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={handleChange} placeholder="0.00" required /></div></div>
          <div><label htmlFor="expense-category">Category</label><select id="expense-category" name="category" value={form.category} onChange={handleChange}><option>Food</option><option>Transport</option><option>Shopping</option><option>Bills</option><option>Health</option><option>Education</option><option>Other</option></select></div>
        </div>
        <label htmlFor="expense-date">Date</label>
        <input id="expense-date" name="date" type="date" value={form.date} onChange={handleChange} required />
        <label htmlFor="expense-description">Description <span>Optional</span></label>
        <textarea id="expense-description" name="description" value={form.description} onChange={handleChange} rows="3" maxLength="180" placeholder="Add a note about this expense..." />
        <div className={styles.actions}><button className={styles.submit} type="submit">{expenseToEdit ? "Save changes" : <><span aria-hidden="true">+</span> Add expense</>}</button>{expenseToEdit && <button className={styles.cancel} type="button" onClick={onCancelEdit}>Cancel</button>}</div>
        <p className={styles.formNote}>Your entries are saved in this browser.</p>
      </form>
    </section>
  );
}

export default ExpenseForm;
