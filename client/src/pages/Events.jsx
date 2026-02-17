import React, { useEffect, useState } from 'react'
import api from '../api'
import EventCard from '../components/EventCard'

export default function Events(){
  const [events, setEvents] = useState([])
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const fetchEvents = async () => {
      try {
        setLoading(true)
        const res = await api.get('/events', { params: { search: q } })
        setEvents(res.data)
      } catch (err) {
        console.error('Error fetching events:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchEvents()
  }, [q])

  return (
    <div className="page">
      <div className="container">
        <h1>Discover Events</h1>
        <p style={{color: '#666', marginBottom: '20px'}}>Explore and register for amazing events</p>
        
        <div style={{marginBottom: '30px'}}>
          <input 
            type="text"
            placeholder="🔍 Search events by name, category, or location..." 
            value={q} 
            onChange={e=>setQ(e.target.value)}
            style={{width: '100%', padding: '12px 15px', fontSize: '16px'}}
          />
        </div>

        {loading ? (
          <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
            <p>Loading events...</p>
          </div>
        ) : events.length === 0 ? (
          <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
            <p>No events found. Try a different search.</p>
          </div>
        ) : (
          <>
            <p style={{marginBottom: '20px', color: '#666', fontWeight: 'bold'}}>
              {events.length} event{events.length !== 1 ? 's' : ''} found
            </p>
            <div className="events-grid">
              {events.map(ev => <EventCard key={ev._id} ev={ev} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
