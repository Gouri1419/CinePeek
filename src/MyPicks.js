import React from 'react';

function MyPicks({ picks, setPicks }) {
  const handleRemove = (id) => {
    const updated = picks.filter((movie) => movie.imdbID !== id);
    setPicks(updated);
  };

  return (
    <div className="my-picks">
      <h2>My Picks</h2>
      {picks.length === 0 ? (
        <p>No movies added yet.</p>
      ) : (
        <div className="movie-list">
          {picks.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <img src={movie.Poster} alt={movie.Title} />
              <div className="movie-info">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
                <button onClick={() => handleRemove(movie.imdbID)}>Remove</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyPicks;
