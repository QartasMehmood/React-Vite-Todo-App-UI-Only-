import styles from "./Summary.module.css";

function Summary({ expenses, formatMoney }) {
  const now = new Date();
  const thisMonth = expenses.filter((expense) => {
    const date = new Date(`${expense.date}T12:00:00`);
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  });
  const monthTotal = thisMonth.reduce((sum, expense) => sum + Number(expense.amount), 0);
  const average = thisMonth.length ? monthTotal / thisMonth.length : 0;
  const categories = new Set(thisMonth.map((expense) => expense.category)).size;

  const cards = [
    { label: "Spent this month", value: formatMoney(monthTotal), note: `${thisMonth.length} recorded ${thisMonth.length === 1 ? "expense" : "expenses"}`, icon: "↗", tone: "green" },
    { label: "Average expense", value: formatMoney(average), note: "Per transaction this month", icon: "◌", tone: "blue" },
    { label: "Categories used", value: String(categories), note: "Different spending areas", icon: "▦", tone: "amber" },
  ];

  return (
    <section className={styles.grid} aria-label="Expense summary">
      {cards.map((card) => (
        <article className={styles.card} key={card.label}>
          <div className={styles.cardTop}><span>{card.label}</span><span className={`${styles.icon} ${styles[card.tone]}`} aria-hidden="true">{card.icon}</span></div>
          <strong className={styles.value}>{card.value}</strong>
          <span className={styles.note}>{card.note}</span>
        </article>
      ))}
    </section>
  );
}

export default Summary;
