import React, { useEffect, useState } from 'react';
import MovieCard from './MovieCard';

const API_KEY = '6b357a43';

function Movies({ picks, setPicks }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(`https://www.omdbapi.com/?s=batman&apikey=${API_KEY}`)
      .then(res => res.json())
      .then(data => {
        if (data.Search) {
          setMovies(data.Search);
        }
      });
  }, []);
  

  return (
    <div className="movies">
      <h2>Movie List</h2>
      <div className="movie-list">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            picks={picks}
            setPicks={setPicks}
          />
        ))}
      </div>
    </div>
  );
}

export default Movies;
