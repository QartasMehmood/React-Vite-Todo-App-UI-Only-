import styles from "./index.module.css";

function TodoCard({ todo }) {
  const priorityClass = styles[todo.priority.toLowerCase()];
  const cardClass = todo.completed ? styles.card + " " + styles.completed : styles.card;
  const checkClass = todo.completed
    ? styles.completeButton + " " + styles.checked
    : styles.completeButton;

  return (
    <article className={cardClass}>
      <button
        className={checkClass}
        type="button"
        aria-label={todo.completed ? "Mark task incomplete" : "Mark task complete"}
      >
        {todo.completed ? "✓" : ""}
      </button>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3>{todo.title}</h3>
          <span className={styles.priority + " " + priorityClass}><span />{todo.priority}</span>
        </div>
        <p className={styles.description}>{todo.description}</p>
        <div className={styles.meta}>
          <span className={styles.tag}>{todo.category}</span>
          <span className={styles.due}><span aria-hidden="true">◷</span> {todo.due}</span>
          {todo.completed && <span className={styles.doneLabel}>Completed</span>}
        </div>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.editButton}>Edit</button>
        <button type="button" className={styles.deleteButton}>Delete</button>
      </div>
    </article>
  );
}

export default TodoCard;
