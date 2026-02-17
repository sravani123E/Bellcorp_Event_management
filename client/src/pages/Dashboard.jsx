import React, { useEffect, useState, useContext } from 'react'
import api from '../api'
import { AuthContext } from '../context/AuthContext'

export default function Dashboard(){
  const { user } = useContext(AuthContext)
  const [regs, setRegs] = useState([])

  useEffect(()=>{
    const f = async ()=>{
      const res = await api.get('/registrations')
      setRegs(res.data)
    }
    f()
  }, [])

  // Simple split upcoming/past
  const upcoming = regs.filter(r=> new Date(r.event.datetime) > new Date())
  const past = regs.filter(r=> new Date(r.event.datetime) <= new Date())

  return (
    <div style={{padding:10}}>
      <h2>{user?.name}'s Dashboard</h2>
      <h3>Upcoming</h3>
      {upcoming.map(r=> <div key={r._id}>{r.event.name} — {new Date(r.event.datetime).toLocaleString()}</div>)}
      <h3>Past</h3>
      {past.map(r=> <div key={r._id}>{r.event.name} — {new Date(r.event.datetime).toLocaleString()}</div>)}
    </div>
  )
}
