
function Filters({
  categories,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
}) {
  return (
    <div className="filters">
      <div className="filter-group">
        <label htmlFor="category-filter">Categoria:</label>

        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">Todas as categorias</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="price-filter">Preço máximo:</label>

        <input
          id="price-filter"
          type="number"
          min="0"
          placeholder="Ex.: 500"
          value={maxPrice}
          onChange={(event) => onMaxPriceChange(event.target.value)}
        />
      </div>
    </div>
  );
}

export default Filters;