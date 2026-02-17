import React, { useEffect, useState, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api'
import { AuthContext } from '../context/AuthContext'
import SuccessModal from '../components/SuccessModal'

export default function EventDetails(){
  const { id } = useParams()
  const [ev, setEv] = useState(null)
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const { user } = useContext(AuthContext)
  const nav = useNavigate()

  useEffect(()=>{
    const f = async ()=>{
      try {
        setLoading(true)
        const res = await api.get(`/events/${id}`)
        setEv(res.data)
      } catch (err) {
        console.error('Error fetching event:', err)
      } finally {
        setLoading(false)
      }
    }
    f()
  }, [id])

  const handleRegister = async () => {
    if (!user) return nav('/login')
    try {
      setRegistering(true)
      await api.post(`/events/${id}/register`)
      setShowSuccess(true)
    } catch (err) {
      alert('Registration failed: ' + (err.response?.data?.message || err.message))
    } finally {
      setRegistering(false)
    }
  }

  if (loading) return <div className="page"><div className="container"><p style={{textAlign: 'center', color: '#999'}}>Loading event details...</p></div></div>
  if (!ev) return <div className="page"><div className="container"><p style={{textAlign: 'center', color: '#999'}}>Event not found</p></div></div>

  const capacityPercent = ev.capacity ? Math.round(((ev.capacity - (ev.availableSeats || 0)) / ev.capacity) * 100) : 0
  const date = new Date(ev.datetime)
  const formattedDate = date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  const formattedTime = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="page">
      <div className="container">
        <div className="event-details">
          <div style={{marginBottom: '20px'}}>
            <span className="category">{ev.category || 'General'}</span>
          </div>
          
          <h1>{ev.name}</h1>
          
          <div style={{backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '5px', marginBottom: '20px'}}>
            <p style={{margin: '8px 0'}}><strong>📅 Date & Time:</strong> {formattedDate} at {formattedTime}</p>
            <p style={{margin: '8px 0'}}><strong>📍 Location:</strong> {ev.location}</p>
            <p style={{margin: '8px 0'}}><strong>👤 Organizer:</strong> {ev.organizer}</p>
          </div>

          <h3 style={{marginTop: '25px', marginBottom: '10px'}}>About This Event</h3>
          <p style={{lineHeight: '1.8', fontSize: '16px', color: '#555', marginBottom: '25px'}}>{ev.description}</p>

          <div style={{backgroundColor: '#e8f5e9', padding: '15px', borderRadius: '5px', marginBottom: '25px'}}>
            <h3 style={{color: '#28a745', marginBottom: '10px'}}>Capacity & Availability</h3>
            <p style={{margin: '8px 0'}}>Total Capacity: <strong>{ev.capacity} seats</strong></p>
            <p style={{margin: '8px 0'}}>Available Seats: <strong style={{color: ev.availableSeats > 0 ? '#28a745' : '#dc3545'}}>{ev.availableSeats || 0} seat{(ev.availableSeats || 0) !== 1 ? 's' : ''}</strong></p>
            <div style={{width: '100%', height: '8px', backgroundColor: '#e0e0e0', borderRadius: '4px', marginTop: '10px', overflow: 'hidden'}}>
              <div style={{
                width: `${capacityPercent}%`,
                height: '100%',
                backgroundColor: capacityPercent > 80 ? '#dc3545' : capacityPercent > 50 ? '#ffc107' : '#28a745',
                transition: 'width 0.3s ease'
              }}></div>
            </div>
            <p style={{fontSize: '12px', color: '#666', marginTop: '8px'}}>{capacityPercent}% capacity</p>
          </div>

          <button 
            onClick={handleRegister} 
            disabled={ev.availableSeats <= 0 || registering || !user}
            style={{
              backgroundColor: ev.availableSeats > 0 && user ? '#28a745' : '#ccc',
              color: 'white',
              padding: '15px 40px',
              fontSize: '16px',
              borderRadius: '5px',
              border: 'none',
              cursor: ev.availableSeats > 0 && user ? 'pointer' : 'not-allowed',
              transition: 'all 0.3s ease',
              width: '100%'
            }}
            onMouseOver={(e) => {
              if (ev.availableSeats > 0 && user && !registering) {
                e.target.style.backgroundColor = '#218838'
              }
            }}
            onMouseOut={(e) => {
              if (ev.availableSeats > 0 && user) {
                e.target.style.backgroundColor = '#28a745'
              }
            }}
          >
            {registering ? 'Processing...' : ev.availableSeats <= 0 ? 'Event Full' : !user ? 'Login to Register' : '🎫 Register Now'}
          </button>

          {!user && (
            <p style={{textAlign: 'center', marginTop: '15px', color: '#666'}}>
              <a href="/login" style={{color: '#007bff', textDecoration: 'none'}}>Sign in</a> to register for this event
            </p>
          )}
        </div>
      </div>

      <SuccessModal 
        show={showSuccess}
        title="Registration Successful!"
        message={`You've successfully registered for ${ev.name}. Check your dashboard to manage your registrations.`}
        onClose={() => {
          setShowSuccess(false)
          nav('/dashboard')
        }}
      />
    </div>
  )
}
