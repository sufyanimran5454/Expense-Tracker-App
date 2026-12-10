import { useEffect, useState } from "react";
import Header from "../../components/Header/Header.jsx";
import Summary from "../../components/Summary/Summary.jsx";
import ExpenseForm from "../../components/ExpenseForm/ExpenseForm.jsx";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import ExpenseCard from "../../components/ExpenseCard/ExpenseCard.jsx";
import styles from "./Home.module.css";

function Home() {
  // Load saved expenses when the app opens.
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("myExpenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("All");
  const [editingExpense, setEditingExpense] = useState(null);

  // Save expenses whenever the list changes.
  useEffect(() => {
    localStorage.setItem("myExpenses", JSON.stringify(expenses));
  }, [expenses]);

  function saveExpense(expense) {
    if (editingExpense) {
      const updatedExpenses = expenses.map((item) => {
        if (item.id === editingExpense.id) {
          return { ...expense, id: editingExpense.id };
        }
        return item;
      });

      setExpenses(updatedExpenses);
      setEditingExpense(null);
    } else {
      const newExpense = {
        ...expense,
        id: Date.now()
      };

      setExpenses([newExpense, ...expenses]);
    }
  }

  function deleteExpense(id) {
    const confirmDelete = window.confirm("Are you sure you want to delete this expense?");

    if (confirmDelete) {
      const updatedExpenses = expenses.filter((expense) => expense.id !== id);
      setExpenses(updatedExpenses);
    }
  }

  function editExpense(expense) {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title.toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = category === "All" || expense.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <Header />

      <main className={styles.main}>
        <h2 className={styles.pageTitle}>Expense Dashboard</h2>
        <p className={styles.welcome}>Add and manage your daily expenses here.</p>

        <Summary expenses={expenses} />

        <div className={styles.content}>
          <ExpenseForm
            onSave={saveExpense}
            editingExpense={editingExpense}
            onCancelEdit={() => setEditingExpense(null)}
          />

          <section className={styles.expenseSection}>
            <h2>My Expenses</h2>

            <SearchBar
              searchText={searchText}
              setSearchText={setSearchText}
              category={category}
              setCategory={setCategory}
            />

            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((expense) => (
                <ExpenseCard
                  key={expense.id}
                  expense={expense}
                  onEdit={editExpense}
                  onDelete={deleteExpense}
                />
              ))
            ) : (
              <p className={styles.emptyMessage}>No expenses found. Add your first expense!</p>
            )}
          </section>
        </div>

        <footer className={styles.footer}>My Expense Tracker - Student Project</footer>
      </main>
    </div>
  );
}

export default Home;
