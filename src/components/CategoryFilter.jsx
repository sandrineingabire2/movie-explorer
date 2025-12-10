const CategoryFilter = ({ category, setCategory }) => (
  <select
    className="input"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    style={{ marginBottom: '2rem', width: '200px' }}
  >
    <option value="">All Genres</option>
    <option value="Drama">Drama</option>
    <option value="Comedy">Comedy</option>
    <option value="Action">Action</option>
    <option value="Thriller">Thriller</option>
    <option value="Horror">Horror</option>
    <option value="Romance">Romance</option>
    <option value="Science-Fiction">Sci-Fi</option>
  </select>
);

export default CategoryFilter;