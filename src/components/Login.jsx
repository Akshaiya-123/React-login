import React from 'react';

import "./Login.css";

function Login() {
  const handleLogin = () => {
    alert("Login successfully");
  };

  return (
    <div className='login-container'>
      <div className='login-box'>
        <h2>Login Form</h2>
        <input type="text" placeholder='Email or Username' />
        <input type="password" placeholder='Password' />
        <button onClick={handleLogin}>Login</button>
        <p><a href="#">Forget Password?</a></p>
      </div>
    </div>
  );
}

export default Login;
