import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

export default function Navbar(){
  const { user, logout } = useContext(AuthContext)
  const nav = useNavigate()
  return (
    <nav style={{padding:10, borderBottom:'1px solid #ddd'}}>
      <Link to="/events" style={{marginRight:10}}>Events</Link>
      {user ? (
        <>
          <Link to="/dashboard" style={{marginRight:10}}>Dashboard</Link>
          <span style={{marginRight:10}}>Hi, {user.name}</span>
          <button onClick={()=>{logout(); nav('/login')}}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login" style={{marginRight:10}}>Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  )
}
