import { useFavorites } from '../hooks/useFavorites';

const Favorites = () => {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <div className="container">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>My List</h1>
      {favorites.length === 0 ? (
        <p style={{ fontSize: '1.2rem', color: '#ccc' }}>You have 0 favorite shows</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
          {favorites.map(movie => (
            <div key={movie.id} className="movie-card">
              <img src={movie.image} alt={movie.title} className="movie-image" />
              <div className="movie-overlay" style={{ opacity: 1 }}>
                <h3>{movie.title}</h3>
                <p>{movie.genre} • {movie.year}</p>
                <p>★ {movie.rating}</p>
                <button className="btn" onClick={() => removeFavorite(movie.id)} style={{ marginTop: '10px' }}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;