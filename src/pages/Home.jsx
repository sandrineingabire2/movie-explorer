import { useState } from 'react';
import { useFetchMovies } from '../hooks/useFetchMovies';
import { useFavorites } from '../hooks/useFavorites';
import MovieCard from '../components/MovieCard';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';

const Home = () => {
  const { movies, loading } = useFetchMovies();
  const { favorites, addFavorite } = useFavorites();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === '' || movie.genre === category)
  );

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Popular Shows</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <CategoryFilter category={category} setCategory={setCategory} />
      
      {filteredMovies.length === 0 ? (
        <p>No shows found</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
          {filteredMovies.map(movie => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onAddFavorite={addFavorite}
              isFavorite={favorites.some(f => f.id === movie.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;