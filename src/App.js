import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import MyPicks from './MyPicks';
import NavBar from './NavBar';
import Movies from './Movies';

function App() {
  const [picks, setPicks] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false); 

  return (
    <Router>
      <NavBar />
      <Routes>
        <Route
          path="/"
          element={<Login setIsLoggedIn={setIsLoggedIn} />} 
        />
        <Route
          path="/register"
          element={<Register setIsLoggedIn={setIsLoggedIn} />} 
        />
        <Route path="/home" element={<Home picks={picks} setPicks={setPicks} />} />
        <Route path="/movies" element={<Movies picks={picks} setPicks={setPicks} />} />
        <Route path="/mypicks" element={<MyPicks picks={picks} setPicks={setPicks} />} />
      </Routes>
    </Router>
  );
}

export default App;
