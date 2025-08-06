import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav className="navbar">
      <h1>CinePeek</h1>
      <div className="links">
        <Link to="/home">Home</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/mypicks">My Picks</Link>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default NavBar;
