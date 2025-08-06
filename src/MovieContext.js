import React, { createContext, useState } from 'react';

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);

  const addMovie = (movie) => setMovies([...movies, movie]);
  const updateMovie = (index, newMovie) => {
    const updated = [...movies];
    updated[index] = newMovie;
    setMovies(updated);
  };
  const deleteMovie = (index) => {
    const updated = [...movies];
    updated.splice(index, 1);
    setMovies(updated);
  };

  return (
    <MovieContext.Provider value={{ movies, addMovie, updateMovie, deleteMovie }}>
      {children}
    </MovieContext.Provider>
  );
};
