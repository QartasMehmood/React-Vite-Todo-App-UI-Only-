import styles from "./index.module.css";

function SearchBar() {
  return (
    <label className={styles.search}>
      <span className={styles.icon} aria-hidden="true">⌕</span>
      <span className={styles.visuallyHidden}>Search tasks</span>
      <input type="search" placeholder="Search your tasks..." />
      <kbd>⌘ K</kbd>
    </label>
  );
}

export default SearchBar;
