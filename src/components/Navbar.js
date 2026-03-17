// src/components/Navbar.js

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css'; 

function Navbar() {
  const location = useLocation();
  // Determine if we are on the homepage
  const isHomePage = location.pathname === '/';

  // Apply a special class for the homepage
  const navbarClass = isHomePage ? 'navbar navbar-transparent' : 'navbar';

  return (
    <nav className="navbar">
      <div className="navbar-content">
        
        {/* --- Logo Text Link --- */}
        <Link to="/" className="nav-logo">
          Dear Rishu 💕
        </Link>

        {/* --- Navigation Links (Right Side) --- */}
        <div className="nav-links">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/story" className="nav-item">Our Story</Link>
          <Link to="/thoughts" className="nav-item">My Thoughts</Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;