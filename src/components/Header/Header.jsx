import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Expense Tracker home">
        <span className={styles.logo} aria-hidden="true">₨</span>
        <span>Expense Tracker<span className={styles.period}>.</span></span>
      </a>
      <div className={styles.tagline}><span className={styles.statusDot} /> Your money, in a clearer picture</div>
      <div className={styles.profile} aria-label="Personal expense tracker"><span>Q</span><div><strong>My wallet</strong><small>Personal account</small></div></div>
    </header>
  );
}

export default Header;
