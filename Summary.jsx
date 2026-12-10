import styles from "./Summary.module.css";

function Summary({ expenses }) {
  const total = expenses.reduce((sum, expense) => {
    return sum + Number(expense.amount);
  }, 0);

  return (
    <section className={styles.summary}>
      <div className={styles.card}>
        <p>Total Expenses</p>
        <h2>Rs. {total.toLocaleString("en-PK")}</h2>
      </div>

      <div className={styles.card}>
        <p>Number of Expenses</p>
        <h2>{expenses.length}</h2>
      </div>
    </section>
  );
}

export default Summary;
