import styles from "./index.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#top" aria-label="Daymark home">
        <span className={styles.brandMark} aria-hidden="true">✓</span>
        <span>daymark</span>
      </a>
      <div className={styles.headerCenter}>
        <span className={styles.headerDot} />
        <span>Your personal workspace</span>
      </div>
      <div className={styles.avatar} aria-label="Your profile">JD</div>
    </header>
  );
}

export default Header;
