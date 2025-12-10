import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchMovieById } from '../utils/api';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetchMovieById(id).then(setMovie);
  }, [id]);

  if (!movie) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <Link to="/" className="btn" style={{ marginBottom: '2rem', display: 'inline-block' }}>
        ← Back
      </Link>
      <div style={{ display: 'flex', gap: '2rem', maxWidth: '1000px' }}>
        <img src={movie.image} alt={movie.title} style={{ width: '300px', borderRadius: '8px' }} />
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{movie.title}</h1>
          <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}><strong>Genre:</strong> {movie.genre}</p>
          <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}><strong>Year:</strong> {movie.year}</p>
          <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}><strong>Rating:</strong> ⭐ {movie.rating}</p>
          <p style={{ lineHeight: '1.6', color: '#ccc' }}>{movie.summary}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;