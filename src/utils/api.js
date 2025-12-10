const API_URL = 'https://api.tvmaze.com/shows';

const transformShow = (show) => ({
  id: show.id,
  title: show.name,
  genre: show.genres?.[0] || 'Unknown',
  year: show.premiered ? new Date(show.premiered).getFullYear() : 'N/A',
  rating: show.rating?.average || 'N/A',
  image: show.image?.medium || show.image?.original,
  summary: show.summary?.replace(/<[^>]*>/g, '') || 'No summary available'
});

export const fetchMovies = async () => {
  const response = await fetch(API_URL);
  const shows = await response.json();
  return shows.slice(0, 50).map(transformShow);
};

export const fetchMovieById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  const show = await response.json();
  return transformShow(show);
};