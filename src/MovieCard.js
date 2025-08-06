import React from 'react';

function MovieCard({ movie, picks, setPicks }) {
  const isPicked = picks.some((m) => m.imdbID === movie.imdbID);

  const handlePick = () => {
    if (!isPicked) {
      setPicks([...picks, movie]);
    }
  };

  return (
    <div className="movie-card">
      <img src={movie.Poster} alt={movie.Title} />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
        <button onClick={handlePick} disabled={isPicked}>
          {isPicked ? 'Added' : 'Add to My Picks'}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;
