import styles from "./index.module.css";

function TodoForm() {
  return (
    <section className={styles.panel} aria-labelledby="form-title">
      <div className={styles.heading}>
        <div><p className={styles.eyebrow}>MAKE A LITTLE PLAN</p><h2 id="form-title">Add a task</h2></div>
        <span className={styles.plus} aria-hidden="true">+</span>
      </div>
      <form className={styles.form}>
        <label className={styles.label} htmlFor="todo-title">Title</label>
        <input className={styles.input} id="todo-title" type="text" placeholder="e.g. Plan the week" />
        <label className={styles.label} htmlFor="todo-description">Description <span>Optional</span></label>
        <textarea className={styles.textarea} id="todo-description" rows="3" placeholder="Add a few helpful details..." />
        <label className={styles.label} htmlFor="todo-priority">Priority</label>
        <select className={styles.select} id="todo-priority" defaultValue="Medium">
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <button className={styles.addButton} type="button"><span aria-hidden="true">+</span> Add task</button>
        <p className={styles.formNote}>A clear next step makes it easier to begin.</p>
      </form>
    </section>
  );
}

export default TodoForm;
