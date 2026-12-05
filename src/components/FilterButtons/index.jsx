import styles from "./index.module.css";

const filters = [
  { label: "All", count: "4", active: true },
  { label: "Active", count: "3", active: false },
  { label: "Completed", count: "1", active: false },
];

function FilterButtons() {
  return (
    <div className={styles.filters} aria-label="Filter tasks">
      {filters.map((filter) => (
        <button
          className={filter.active ? styles.activeFilter : styles.filter}
          type="button"
          aria-pressed={filter.active}
          key={filter.label}
        >
          {filter.label}<span>{filter.count}</span>
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
