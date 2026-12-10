import styles from "./SearchBar.module.css";

function SearchBar({ searchText, setSearchText, category, setCategory }) {
  return (
    <div className={styles.searchArea}>
      <input
        type="text"
        placeholder="Search expenses..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />

      <select value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="All">All Categories</option>
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Bills</option>
        <option>Education</option>
        <option>Health</option>
        <option>Other</option>
      </select>
    </div>
  );
}

export default SearchBar;
