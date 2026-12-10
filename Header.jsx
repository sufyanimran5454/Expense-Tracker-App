import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1>💰 My Expense Tracker</h1>
        <p>Manage your money easily</p>
      </div>
    </header>
  );
}

export default Header;
