import { Movie } from '../types';

const STORAGE_KEY = 'wase_records_movies_v1';

const INITIAL_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Inception',
    posterUrl: 'https://image.tmdb.org/t/p/original/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    downloadUrl: '#',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    year: '2010',
    rating: '8.8'
  },
  {
    id: '2',
    title: 'Interstellar',
    posterUrl: 'https://image.tmdb.org/t/p/original/gEU2QniL6E8ahDsVkz8nG4yq105.jpg',
    downloadUrl: '#',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    year: '2014',
    rating: '8.6'
  },
  {
    id: '3',
    title: 'The Dark Knight',
    posterUrl: 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    downloadUrl: '#',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    year: '2008',
    rating: '9.0'
  }
];

export const getMovies = (): Movie[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOVIES));
    return INITIAL_MOVIES;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Failed to parse movies", e);
    return INITIAL_MOVIES;
  }
};

export const saveMovie = (movie: Movie): Movie[] => {
  const movies = getMovies();
  const existingIndex = movies.findIndex(m => m.id === movie.id);
  
  let newMovies;
  if (existingIndex >= 0) {
    newMovies = [...movies];
    newMovies[existingIndex] = movie;
  } else {
    newMovies = [movie, ...movies];
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newMovies));
  return newMovies;
};

export const deleteMovieById = (id: string): Movie[] => {
  const movies = getMovies().filter(m => m.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  return movies;
};