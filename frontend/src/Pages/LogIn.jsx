import React from 'react';
import './CSS/LogIn.css';

export const LogIn = () => {
  return (
    <div className="login">
      <div className="login-container">
        <h1>Log In</h1>
        <div className="login-fields">
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
        </div>
        <button>Continue</button>
        <p className="login-signup">
          Don't have an account? <span>Sign Up</span>

        </p>
      
      </div>
    </div>
  );
};

export default LogIn;
