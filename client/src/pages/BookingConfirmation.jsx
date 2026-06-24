import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import api from '../utils/api'

export default function BookingConfirmation() {
  const { bookingId } = useParams()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/bookings/${bookingId}`).then(({ data }) => setBooking(data.booking)).catch(() => {}).finally(() => setLoading(false))
  }, [bookingId])

  if (loading) return (
    <div className="content-wrap" style={{ paddingTop: 60, textAlign: 'center' }}>
      <div className="skeleton" style={{ height: 24, width: 240, borderRadius: 4, margin: '0 auto 12px' }} />
      <div className="skeleton" style={{ height: 16, width: 200, borderRadius: 4, margin: '0 auto' }} />
    </div>
  )

  if (!booking) return (
    <div className="content-wrap" style={{ paddingTop: 60, textAlign: 'center' }}>
      <h2 style={{ fontSize: 20, color: '#1d1d1d' }}>Booking not found</h2>
      <Link to="/" style={{ color: '#d84e55', fontSize: 14, marginTop: 8, display: 'inline-block' }}>Go home</Link>
    </div>
  )

  const badge = (s) => {
    const m = { confirmed: '#e6f7e6', cancelled: '#fde9ea', pending: '#fff8e1' }
    const c = { confirmed: '#2e7d32', cancelled: '#d84e55', pending: '#f57f17' }
    return <span style={{ background: m[s] || '#f7f7f7', color: c[s] || '#1d1d1d', padding: '2px 10px', borderRadius: 10, fontSize: 12, fontWeight: 600 }}>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
  }

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 40, paddingBottom: 40, maxWidth: 560 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#e6f7e6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', fontSize: 28 }}>✓</div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1d1d1d' }}>Booking Confirmed!</h1>
          <p style={{ fontSize: 13, color: '#6f6f6f', marginTop: 4 }}>Your tickets have been booked successfully</p>
        </div>
        <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16, paddingBottom: 12, borderBottom: '1px solid #e5e5e5' }}>
            <span style={{ fontSize: 20 }}>🎫</span>
            <div><p style={{ fontSize: 11, color: '#6f6f6f' }}>Booking ID</p><p style={{ fontFamily: 'monospace', fontWeight: 700, color: '#1d1d1d' }}>{booking.bookingId}</p></div>
            <span style={{ marginLeft: 'auto' }}>{badge(booking.status)}</span>
          </div>
          {booking.bus && (
            <>
              <div style={{ marginBottom: 12 }}>
                <p style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em' }}>Bus</p>
                <p style={{ fontWeight: 600, color: '#1d1d1d' }}>{booking.bus.name}</p>
                <p style={{ fontSize: 12, color: '#6f6f6f' }}>{booking.bus.busType}</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div><p style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em' }}>Departure</p><p style={{ fontWeight: 600, color: '#1d1d1d' }}>{booking.bus.departure?.time}</p><p style={{ fontSize: 12, color: '#6f6f6f' }}>{booking.bus.departure?.city}</p></div>
                <div><p style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em' }}>Arrival</p><p style={{ fontWeight: 600, color: '#1d1d1d' }}>{booking.bus.arrival?.time}</p><p style={{ fontSize: 12, color: '#6f6f6f' }}>{booking.bus.arrival?.city}</p></div>
              </div>
            </>
          )}
          {booking.train && (
            <>
              <div style={{ marginBottom: 12 }}>
                <p style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em' }}>Train</p>
                <p style={{ fontWeight: 600, color: '#1d1d1d' }}>{booking.train.name}</p>
                <p style={{ fontSize: 12, color: '#6f6f6f' }}>{booking.train.trainNumber} · {booking.train.operator}</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div><p style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em' }}>Departure</p><p style={{ fontWeight: 600, color: '#1d1d1d' }}>{booking.train.departure?.time}</p><p style={{ fontSize: 12, color: '#6f6f6f' }}>{booking.train.departure?.city}</p></div>
                <div><p style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em' }}>Arrival</p><p style={{ fontWeight: 600, color: '#1d1d1d' }}>{booking.train.arrival?.time}</p><p style={{ fontSize: 12, color: '#6f6f6f' }}>{booking.train.arrival?.city}</p></div>
              </div>
            </>
          )}
          <div style={{ marginBottom: 12 }}>
            <p style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em' }}>Passengers</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
              {booking.passengers.map((p, i) => <span key={i} style={{ padding: '3px 10px', background: '#f7f7f7', borderRadius: 3, fontSize: 12, color: '#555' }}>{p.name} ({p.seatNumber})</span>)}
            </div>
          </div>
          <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 12, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 12, color: '#6f6f6f' }}>Total Paid</span><span style={{ fontSize: 20, fontWeight: 700, color: '#1d1d1d' }}>₹{booking.totalAmount}</span>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 20 }}>
          <Link to="/my-bookings" style={{ padding: '10px 24px', borderRadius: 4, border: '1px solid #e5e5e5', fontSize: 13, fontWeight: 600, color: '#1d1d1d', background: '#fff', textDecoration: 'none', fontFamily: 'Inter, sans-serif', transition: 'transform .18s cubic-bezier(.16,1,.3,1)' }}
            onMouseEnter={e => e.target.style.borderColor = '#d84e55'} onMouseLeave={e => e.target.style.borderColor = '#e5e5e5'}
          >My Bookings</Link>
          <Link to="/" style={{ padding: '10px 24px', borderRadius: 4, border: 'none', fontSize: 13, fontWeight: 700, color: '#fcfcfc', background: '#d63941', textDecoration: 'none', fontFamily: 'Inter, sans-serif', transition: 'transform .18s cubic-bezier(.16,1,.3,1)' }}
            onMouseEnter={e => { e.target.style.background = '#c53038'; e.target.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.target.style.background = '#d63941'; e.target.style.transform = 'none' }}
            onMouseDown={e => e.target.style.transform = 'scale(.97)'} onMouseUp={e => e.target.style.transform = 'none'}
          >Book Another →</Link>
        </div>
      </div>
    </div>
  )
}
