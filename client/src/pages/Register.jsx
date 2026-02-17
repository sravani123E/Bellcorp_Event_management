import React, { useState, useContext } from 'react'
import api from '../api'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { saveAuth } = useContext(AuthContext)
  const nav = useNavigate()

  const submit = async (e)=>{
    e.preventDefault()
    const res = await api.post('/auth/register', { name, email, password })
    saveAuth(res.data.user, res.data.token)
    nav('/events')
  }

  return (
    <div style={{padding:10}}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <br/>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <br/>
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <br/>
        <button>Register</button>
      </form>
    </div>
  )
}
