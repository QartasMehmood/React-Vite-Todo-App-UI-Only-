import styles from "./index.module.css";

const summary = [
  { label: "Total tasks", value: "04", note: "Your list at a glance", icon: "▤", tone: "green" },
  { label: "In progress", value: "03", note: "One step at a time", icon: "◷", tone: "gold" },
  { label: "Completed", value: "01", note: "A good start today", icon: "✓", tone: "blue" },
];

function Stats() {
  return (
    <section className={styles.stats} aria-label="Task summary">
      {summary.map((item) => (
        <article className={styles.card} key={item.label}>
          <div className={styles.icon + " " + styles[item.tone]} aria-hidden="true">{item.icon}</div>
          <div className={styles.copy}>
            <p>{item.label}</p><strong>{item.value}</strong><span>{item.note}</span>
          </div>
        </article>
      ))}
    </section>
  );
}

export default Stats;
