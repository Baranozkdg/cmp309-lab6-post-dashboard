export default function FilterForm({ filter, onFilterChange }) {
  return (
    <form className="filter-form" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="title-filter">Filter posts by title</label>
      <input
        id="title-filter"
        type="search"
        value={filter}
        onChange={(event) => onFilterChange(event.target.value)}
        placeholder="Type part of a title..."
      />
    </form>
  );
}
