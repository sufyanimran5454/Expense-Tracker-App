import { useEffect, useState } from "react";
import styles from "./ExpenseForm.module.css";

function ExpenseForm({ onSave, editingExpense, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState("");

  // Put the selected expense details into the form for editing.
  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
      setDescription(editingExpense.description);
    }
  }, [editingExpense]);

  function handleSubmit(event) {
    event.preventDefault();

    const expense = {
      title: title,
      amount: Number(amount),
      category: category,
      date: date,
      description: description
    };

    onSave(expense);

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
    setDescription("");
  }

  return (
    <section className={styles.formBox}>
      <h2>{editingExpense ? "Edit Expense" : "Add New Expense"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Expense Title</label>
        <input
          type="text"
          placeholder="Example: Grocery shopping"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <label>Amount (Rs.)</label>
        <input
          type="number"
          min="1"
          placeholder="Enter amount"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          required
        />

        <label>Category</label>
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option>Food</option>
          <option>Transport</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Education</option>
          <option>Health</option>
          <option>Other</option>
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />

        <label>Description</label>
        <textarea
          rows="3"
          placeholder="Write a short note (optional)"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button className={styles.saveButton} type="submit">
          {editingExpense ? "Update Expense" : "Add Expense"}
        </button>

        {editingExpense && (
          <button className={styles.cancelButton} type="button" onClick={onCancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>
    </section>
  );
}

export default ExpenseForm;
