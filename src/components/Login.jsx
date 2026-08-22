import React, { useState } from 'react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    // prevent page reload on form submit
    e.preventDefault();

    // simple email check — must have @ and a dot after it
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email');
      return;
    }

    // password must not be empty
    if (password.length === 0) {
      setError('Please enter a password');
      return;
    }

    // all good — log the user in
    setError('');
    onLogin();
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>🌐 IPinfo Store</h2>
        <p className="login-subtitle">Login to continue</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />

        {error && <p className="login-error">{error}</p>}

        <button type="submit" className="login-btn">Login</button>
      </form>
    </div>
  );
}

export default Login;