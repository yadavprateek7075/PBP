import React from 'react';
import './Thoughts.css'; // Create this CSS file

function Thoughts() {
  const reasons = [
    "Tumhari smile na mere liye sabse khoobsurat scene hai.",
    "Tumko dekh kr na sab acha lgne lgta h ki jaise ab meri problem khatam ho jaegi.",
    "Tumhara dil yrr bhot bhot bhot bhot saaf h aur main is baat ko bhot admire krta hu.",
    "Tumhare saath na main chup hoke bhi baith skta hu aur baatein bhi kr skta hu, dono hi moments mere liye special h.",
    "You always know how to make me smile, even on my worst days.",
  ];

  // Creates floating heart elements
  const hearts = Array.from({ length: 150}).map((_, index) => (
    <div key={index} className="floating-heart" style={{
        // Random positioning and delay for a natural look
        left: `${Math.random() * 100}vw`,
        animationDelay: `${Math.random() * 8}s`,
        fontSize: `${Math.random() * 1.5 + 0.5}rem` // Random size
    }}>
      &#x2764; {/* HTML entity for a heart */}
    </div>
  ));

  return (
    <div className="thoughts-container">
      {hearts}
      <ul className="reasons-list">
        {reasons.map((reason, index) => (
          <li key={index} className="reason-item">
            <span className="bullet-point">⭐</span> {reason}
          </li>
        ))}
        {/* Add your personalized reasons here! */}
        <li className="reason-item personal-note">
          <span className="bullet-point">💍</span> But most of all, I love you because you are the most amazing person I know.
        </li>
      </ul>
    </div>
  );
}

export default Thoughts;