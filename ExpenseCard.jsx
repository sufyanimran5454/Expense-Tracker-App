import styles from "./ExpenseCard.module.css";

function ExpenseCard({ expense, onEdit, onDelete }) {
  return (
    <div className={styles.expenseCard}>
      <div className={styles.info}>
        <h3>{expense.title}</h3>
        <p>{expense.category} | {expense.date}</p>
        {expense.description && <small>{expense.description}</small>}
      </div>

      <div className={styles.rightSide}>
        <strong>Rs. {Number(expense.amount).toLocaleString("en-PK")}</strong>
        <div className={styles.buttons}>
          <button onClick={() => onEdit(expense)}>Edit</button>
          <button className={styles.deleteButton} onClick={() => onDelete(expense.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExpenseCard;
