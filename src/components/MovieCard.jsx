import { Link } from 'react-router-dom';

const MovieCard = ({ movie, onAddFavorite, isFavorite }) => (
  <div className="movie-card">
    <img src={movie.image || '/placeholder.jpg'} alt={movie.title} className="movie-image" />
    <div className="movie-overlay">
      <h3>{movie.title}</h3>
      <p>{movie.genre} • {movie.year}</p>
      <p>★ {movie.rating}</p>
      <div className="movie-actions">
        <Link to={`/movie/${movie.id}`} className="btn-play">
          ▶ Play
        </Link>
        {!isFavorite && (
          <button className="btn-add" onClick={() => onAddFavorite(movie)}>
            ➕
          </button>
        )}
        <button className="btn-info">
          ℹ️
        </button>
      </div>
    </div>
  </div>
);

export default MovieCard;