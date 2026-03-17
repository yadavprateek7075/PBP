import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Story from './components/Story';
import Thoughts from './components/Thoughts';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story" element={<Story />} />
        <Route path="/thoughts" element={<Thoughts />} />
      </Routes>
    </Router>
  );
}

export default App;
