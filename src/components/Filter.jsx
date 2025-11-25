function Filter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <div style={{ margin: '20px 0' }}>
      <label>Выберите категорию: </label>
      <select value={selectedCategory} onChange={onCategoryChange}>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
  );
}

export default Filter;