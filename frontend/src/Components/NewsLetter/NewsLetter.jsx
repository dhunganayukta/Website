import React from 'react';
import './NewsLetter.css';

const NewsLetter = () => {
  return (
    <div className="newsletter">
      <div className="newsletter-content">
        <h1>Get Exclusive Offers in Your Inbox</h1>
        <p>Subscribe to our newsletter and stay updated with the latest deals and products.</p>
        <div className="newsletter-form">
          <input type="email" placeholder="Your Email Address" />
          <button>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default NewsLetter;
