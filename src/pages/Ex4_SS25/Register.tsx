import React from 'react'
import { Link } from 'react-router-dom'

export default function Register() {
  return (
    <>
      <form className="from-login">
      <h2>Create account</h2>
      <div>
        <label>Your email</label>
        <input type="text" placeholder="name@company.com" />
      </div>
      <div>
        <label>Password</label>
        <input type="password" />
      </div>
      <div>
        <label>Confirm password</label> 
        <input type="password" />
      </div>
      <button type="submit">Create an account</button>
      <p>
        Already have an account? <Link to='/login'>Login here</Link>
      </p>
    </form>
    </>
  )
}
