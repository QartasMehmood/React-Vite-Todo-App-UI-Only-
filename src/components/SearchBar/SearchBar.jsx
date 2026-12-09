import styles from "./SearchBar.module.css";

function SearchBar({ searchTerm, onSearchChange, selectedCategory, onCategoryChange }) {
  return (
    <div className={styles.controls}>
      <label className={styles.search}>
        <span aria-hidden="true">⌕</span><span className={styles.visuallyHidden}>Search expenses</span>
        <input value={searchTerm} onChange={(event) => onSearchChange(event.target.value)} placeholder="Search expenses..." />
      </label>
      <label className={styles.category}><span>Category</span><select value={selectedCategory} onChange={(event) => onCategoryChange(event.target.value)} aria-label="Filter by category"><option value="All">All categories</option><option>Food</option><option>Transport</option><option>Shopping</option><option>Bills</option><option>Health</option><option>Education</option><option>Other</option></select></label>
    </div>
  );
}

export default SearchBar;
