import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../utils/api'

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  const fetch = async () => {
    try { const { data } = await api.get('/bookings'); setBookings(data.bookings) }
    catch { toast.error('Failed to load bookings') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetch() }, [])

  const cancel = async (id) => {
    if (!confirm('Cancel this booking?')) return
    try { await api.put(`/bookings/${id}/cancel`); toast.success('Cancelled'); fetch() }
    catch { toast.error('Failed to cancel') }
  }

  const badge = (s) => {
    const m = { confirmed: { bg: '#e6f7e6', c: '#2e7d32' }, cancelled: { bg: '#fde9ea', c: '#d84e55' }, pending: { bg: '#fff8e1', c: '#f57f17' }, completed: { bg: '#e3f2fd', c: '#1565c0' } }
    const st = m[s] || { bg: '#f7f7f7', c: '#1d1d1d' }
    return <span style={{ background: st.bg, color: st.c, padding: '2px 10px', borderRadius: 10, fontSize: 11, fontWeight: 600 }}>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
  }

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 24, paddingBottom: 40 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1d1d1d', marginBottom: 20 }}>My Bookings</h1>

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ background: '#fff', borderRadius: 8, padding: 16, border: '1px solid #e5e5e5' }}>
                <div className="skeleton" style={{ height: 18, width: '40%', borderRadius: 4, marginBottom: 8 }} />
                <div className="skeleton" style={{ height: 14, width: '60%', borderRadius: 4, marginBottom: 6 }} />
                <div className="skeleton" style={{ height: 14, width: '30%', borderRadius: 4 }} />
              </div>
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', background: '#fff', borderRadius: 8, border: '1px solid #e5e5e5' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎫</div>
            <h3 style={{ fontSize: 18, color: '#1d1d1d', marginBottom: 4 }}>No bookings yet</h3>
            <p style={{ fontSize: 13, color: '#6f6f6f', marginBottom: 20 }}>Start your journey with redBus</p>
            <Link to="/" style={{ padding: '10px 24px', borderRadius: 4, border: 'none', fontSize: 13, fontWeight: 700, color: '#fcfcfc', background: '#d63941', textDecoration: 'none', display: 'inline-block', fontFamily: 'Inter, sans-serif' }}>Book Now →</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {bookings.map((b, i) => (
              <div key={b._id} className="rb-card" style={{ padding: 16, animation: `riseIn 0.45s cubic-bezier(.16,1,.3,1) both`, animationDelay: `${i*40}ms` }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 16 }}>🎫</span>
                    <div><p style={{ fontSize: 11, color: '#6f6f6f' }}>Booking ID</p><p style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 700, color: '#1d1d1d' }}>{b.bookingId}</p></div>
                  </div>
                  {badge(b.status)}
                </div>
                {b.bus && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    <div><h3 style={{ fontWeight: 600, color: '#1d1d1d', fontSize: 14 }}>{b.bus.name || b.bus.operator}</h3><p style={{ fontSize: 12, color: '#6f6f6f' }}>{b.bus.busType}</p></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13 }}>
                      <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 600, color: '#1d1d1d' }}>{b.bus.departure?.time}</div><div style={{ fontSize: 11, color: '#6f6f6f' }}>{b.bus.departure?.city}</div></div>
                      <span style={{ color: '#ccc' }}>→</span>
                      <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 600, color: '#1d1d1d' }}>{b.bus.arrival?.time}</div><div style={{ fontSize: 11, color: '#6f6f6f' }}>{b.bus.arrival?.city}</div></div>
                    </div>
                  </div>
                )}
                {b.train && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    <div><h3 style={{ fontWeight: 600, color: '#1d1d1d', fontSize: 14 }}>{b.train.name}</h3><p style={{ fontSize: 12, color: '#6f6f6f' }}>{b.train.trainNumber}</p></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13 }}>
                      <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 600, color: '#1d1d1d' }}>{b.train.departure?.time}</div><div style={{ fontSize: 11, color: '#6f6f6f' }}>{b.train.departure?.city}</div></div>
                      <span style={{ color: '#ccc' }}>→</span>
                      <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 600, color: '#1d1d1d' }}>{b.train.arrival?.time}</div><div style={{ fontSize: 11, color: '#6f6f6f' }}>{b.train.arrival?.city}</div></div>
                    </div>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e5e5e5', paddingTop: 10 }}>
                  <div style={{ fontSize: 12, color: '#6f6f6f' }}>
                    <span>{b.passengers?.length} passenger(s)</span><span style={{ margin: '0 6px', color: '#ddd' }}>·</span><span style={{ fontWeight: 600, color: '#1d1d1d' }}>₹{b.totalAmount}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <Link to={`/booking/${b.bookingId}`} style={{ padding: '5px 14px', borderRadius: 3, fontSize: 12, fontWeight: 600, color: '#d84e55', background: '#fde9ea', border: 'none', cursor: 'pointer', textDecoration: 'none', fontFamily: 'Inter, sans-serif', transition: 'background .15s ease' }}
                      onMouseEnter={e => e.target.style.background = '#f5d0d3'} onMouseLeave={e => e.target.style.background = '#fde9ea'}
                    >View</Link>
                    {b.status === 'confirmed' && (
                      <button onClick={() => cancel(b._id)} style={{ padding: '5px 14px', borderRadius: 3, fontSize: 12, fontWeight: 600, color: '#d84e55', background: '#fff', border: '1px solid #e5e5e5', cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'all .15s ease' }}
                        onMouseEnter={e => { e.target.style.borderColor = '#d84e55'; e.target.style.background = '#fde9ea' }}
                        onMouseLeave={e => { e.target.style.borderColor = '#e5e5e5'; e.target.style.background = '#fff' }}
                      >Cancel</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
