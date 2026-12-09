import styles from "./ExpenseCard.module.css";

const categoryIcons = { Food: "◒", Transport: "↗", Shopping: "◇", Bills: "▤", Health: "+", Education: "▧", Other: "•" };
const dateFormatter = new Intl.DateTimeFormat("en-PK", { day: "numeric", month: "short", year: "numeric" });

function ExpenseCard({ expense, formatMoney, onEdit, onDelete }) {
  const date = new Date(`${expense.date}T12:00:00`);
  return (
    <article className={styles.card}>
      <span className={styles.icon} aria-hidden="true">{categoryIcons[expense.category] || "•"}</span>
      <div className={styles.details}><div className={styles.titleRow}><h3>{expense.title}</h3><span className={styles.mobileAmount}>{formatMoney(expense.amount)}</span></div><p>{expense.description || "No description added"}</p><div className={styles.meta}><span className={styles.category}>{expense.category}</span><span>{dateFormatter.format(date)}</span></div></div>
      <strong className={styles.amount}>{formatMoney(expense.amount)}</strong>
      <div className={styles.actions}><button type="button" onClick={() => onEdit(expense)} aria-label={`Edit ${expense.title}`} title="Edit">✎</button><button type="button" onClick={() => onDelete(expense.id)} aria-label={`Delete ${expense.title}`} title="Delete">×</button></div>
    </article>
  );
}

export default ExpenseCard;
