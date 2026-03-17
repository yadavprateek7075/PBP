// src/components/Home.js

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css'; 

// IMPORTANT: Ensure these imports match your file extensions (e.g., .JPEG)
import photo1 from '../assets/photo1.jpg'; 
import photo2 from '../assets/photo2.JPG';

const START_DATE = new Date(2022, 11, 10, 1, 3, 0);

function Home() {
  const navigate = useNavigate();
  // New state to manage the visibility of the main content
  const [hasAccepted, setHasAccepted] = useState(false);

  const [timeTogether, setTimeTogether] = useState('');

  // Function to calculate and format the duration
  const calculateDuration = () => {
    const now = new Date();
    const diff = now.getTime() - START_DATE.getTime(); // Difference in milliseconds

    // Calculate time components
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const years = Math.floor(days / 365.25);

    // Calculate remaining time for the granular display
    const remainingDays = days % 365;
    const remainingHours = hours % 24;
    const remainingMinutes = minutes % 60;
    const remainingSeconds = seconds % 60;

    // Format the output string
    const durationString = 
      `${years} Year${years !== 1 ? 's' : ''}, ` +
      `${remainingDays} Day${remainingDays !== 1 ? 's' : ''}, ` +
      `${remainingHours} Hour${remainingHours !== 1 ? 's' : ''}, ` +
      `${remainingMinutes} Minute${remainingMinutes !== 1 ? 's' : ''}, and ` +
      `${remainingSeconds} Second${remainingSeconds !== 1 ? 's' : ''}`;
      
    setTimeTogether(durationString);
  };

  // NEW EFFECT: Start the timer on component mount
  useEffect(() => {
    // Run once immediately
    calculateDuration(); 
    
    // Set up interval to run every second
    const timerId = setInterval(calculateDuration, 1000); 

    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(timerId);
  }, []);

  // You can customize the name or use a variable if you have one
  const partnerName = "My Lovey Dovey Cutipie"; 

  if (!hasAccepted) {
    return (
      <div className="home-container welcome-prompt">
        <h1 className="home-title">{partnerName} 💕</h1>

        {/* NEW: Display the Watch Time */}
        <p className="watch-time-display">
          We've been sharing this journey for: 
          <span className="time-value">{timeTogether}</span>
        </p>

        <p className="welcome-message">
          Hey Girl! Would you like to dive in where our story resides?
        </p>

        <div className="button-group">
          <button 
            className="romantic-button large-button" 
            onClick={() => setHasAccepted(true)}
          >
            Yes, I'd love to! ✨
          </button>
        </div>
      </div>
    );
  }

  // --- This is the content that displays AFTER she clicks "Yes" ---
  return (
    <div className="home-container accepted-view">
      
      {/* NEW: Display the Watch Time again (optional, can be removed) */}
      <p className="watch-time-display accepted-view-time">
          Time Together: <span className="time-value-small">{timeTogether}</span>
      </p>

      <h1 className="home-title">Our Love Story 💕</h1>
      <p className="welcome-message">
        This is our little corner of the internet where our story lives forever. Choose where to go next:
      </p>

      <div className="photo-grid">
        <img src={photo1} alt="Couple Photo 1" className="couple-photo photo-small" />
        <img src={photo2} alt="Couple Photo 2" className="couple-photo photo-small" />
      </div>

      <div className="button-group">
        <button 
          className="romantic-button" 
          onClick={() => navigate('/story')}
        >
          Read Our Story 💫
        </button>
        <button 
          className="romantic-button" 
          onClick={() => navigate('/thoughts')}
        >
          My Thoughts for You 💭
        </button>
      </div>
    </div>
  );
}

export default Home;