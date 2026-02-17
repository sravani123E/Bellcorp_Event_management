import React from 'react'
import { Link } from 'react-router-dom'

export default function EventCard({ ev }){
  const date = new Date(ev.datetime)
  const formattedDate = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  const formattedTime = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  const capacityPercent = ev.capacity ? Math.round(((ev.capacity - (ev.availableSeats || 0)) / ev.capacity) * 100) : 0

  return (
    <div className="event-card">
      <div style={{marginBottom: '12px'}}>
        <h3 style={{marginBottom: '8px'}}>
          <Link to={`/events/${ev._id}`} style={{color: '#007bff', textDecoration: 'none'}}>
            {ev.name}
          </Link>
        </h3>
        <span className="category">{ev.category || 'General'}</span>
      </div>
      
      <p style={{margin: '8px 0', fontSize: '14px', color: '#666'}}>
        <strong>Organizer:</strong> {ev.organizer}
      </p>
      
      <p style={{margin: '8px 0', fontSize: '14px', color: '#666'}}>
        <strong>📍 Location:</strong> {ev.location}
      </p>
      
      <p style={{margin: '8px 0', fontSize: '14px', color: '#666'}}>
        <strong>📅 Date:</strong> {formattedDate} at {formattedTime}
      </p>
      
      <div style={{margin: '12px 0', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px'}}>
        <p style={{margin: '4px 0', fontSize: '13px', color: '#666'}}>
          <strong>Capacity:</strong> {ev.capacity} seats
        </p>
        <p style={{margin: '4px 0', fontSize: '13px', color: ev.availableSeats > 0 ? '#28a745' : '#dc3545'}}>
          <strong>Available:</strong> {ev.availableSeats || 0} seat{(ev.availableSeats || 0) !== 1 ? 's' : ''}
        </p>
        <div style={{width: '100%', height: '6px', backgroundColor: '#e0e0e0', borderRadius: '3px', marginTop: '6px', overflow: 'hidden'}}>
          <div style={{
            width: `${capacityPercent}%`,
            height: '100%',
            backgroundColor: capacityPercent > 80 ? '#dc3545' : capacityPercent > 50 ? '#ffc107' : '#28a745',
            transition: 'width 0.3s ease'
          }}></div>
        </div>
      </div>
      
      <Link to={`/events/${ev._id}`}>
        <button style={{width: '100%', backgroundColor: '#007bff', color: 'white', padding: '10px', marginTop: '12px'}}>
          View Details & Register
        </button>
      </Link>
    </div>
  )
}
