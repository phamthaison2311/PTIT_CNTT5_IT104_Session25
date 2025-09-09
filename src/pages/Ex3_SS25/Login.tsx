import React from 'react'
import { Link } from 'react-router-dom';
export default function Login() {
  return (
    <form className="from-login">
      <h2>Login Account</h2>
      <div>
        <label>Your email</label>
        <input type="text" placeholder="name@company.com" />
      </div>
      <div>
        <label>Password</label>
        <input type="password" />
      </div>
      <button type="submit">Login an account</button>
      <p>
        Already have an account? <Link to= '/register'>Register here</Link>
      </p>
    </form>
  );
}
