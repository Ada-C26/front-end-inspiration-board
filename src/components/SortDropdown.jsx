function SortDropdown({ sortBy, onSortChange }) {
  return (
    <select
      value={sortBy}
      onChange={(event) => onSortChange(event.target.value)}
    >
      <option value="most-liked">Most liked</option>
      <option value="least-liked">Least liked</option>
      <option value="alphabetical">A–Z</option>
    </select>
  )
}

export default SortDropdown