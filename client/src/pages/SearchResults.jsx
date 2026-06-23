import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { HiAdjustments, HiStar } from 'react-icons/hi'
import useBookingStore from '../store/bookingStore'

const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

export default function SearchResults() {
  const [sp] = useSearchParams()
  const navigate = useNavigate()
  const { searchResults, loading, searchBuses, setSelectedBus } = useBookingStore()
  const [filters, setFilters] = useState({ busType: '', sort: '' })
  const [showFilters, setShowFilters] = useState(false)

  const from = sp.get('from') || ''
  const to = sp.get('to') || ''
  const date = sp.get('date') || ''

  useEffect(() => { if (from && to && date) searchBuses(from, to, date) }, [from, to, date])

  const sorted = [...searchResults].filter(b => !filters.busType || b.busType.toLowerCase().includes(filters.busType.toLowerCase())).sort((a, b) => {
    if (filters.sort === 'price_asc') return a.fare - b.fare
    if (filters.sort === 'price_desc') return b.fare - a.fare
    if (filters.sort === 'rating') return b.rating - a.rating
    return 0
  })

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 24, paddingBottom: 40 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1d1d1d' }}>{from} <span style={{ color: '#ccc' }}>→</span> {to}</h1>
            <p style={{ fontSize: 13, color: '#6f6f6f', marginTop: 2 }}>{fmtDate(date)} · {sorted.length} buses found</p>
          </div>
          <button onClick={() => setShowFilters(!showFilters)}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 18px', borderRadius: 4, background: '#fff', border: '1px solid #e5e5e5', fontSize: 13, fontWeight: 600, color: '#1d1d1d', cursor: 'pointer', fontFamily: 'Inter, sans-serif', transition: 'transform .18s cubic-bezier(.16,1,.3,1), border-color .15s ease' }}
            onMouseEnter={e => e.target.style.borderColor = '#d84e55'}
            onMouseLeave={e => e.target.style.borderColor = '#e5e5e5'}
            onMouseDown={e => e.target.style.transform = 'scale(.97)'}
            onMouseUp={e => e.target.style.transform = 'none'}
          ><HiAdjustments /> Filters</button>
        </div>

        {showFilters && (
          <div style={{ background: '#fff', borderRadius: 8, padding: 16, border: '1px solid #e5e5e5', marginBottom: 16, animation: 'riseIn 0.3s cubic-bezier(.16,1,.3,1)' }}>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div><label style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em', display: 'block', marginBottom: 4 }}>Bus Type</label>
                <select value={filters.busType} onChange={e => setFilters({ ...filters, busType: e.target.value })} style={{ padding: '6px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 13, color: '#1d1d1d', background: '#fff', outline: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                  <option value="">All Types</option>
                  <option>AC Sleeper</option><option>AC Seater</option><option>Volvo Multi-Axle</option><option>Non-AC Sleeper</option><option>Non-AC Seater</option><option>AC Semi-Sleeper</option><option>Mercedes Benz</option>
                </select>
              </div>
              <div><label style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em', display: 'block', marginBottom: 4 }}>Sort By</label>
                <select value={filters.sort} onChange={e => setFilters({ ...filters, sort: e.target.value })} style={{ padding: '6px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 13, color: '#1d1d1d', background: '#fff', outline: 'none', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
                  <option value="">Default</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Rating</option>
                </select>
              </div>
              <button onClick={() => { setFilters({ busType: '', sort: '' }); setShowFilters(false) }} style={{ fontSize: 12, color: '#d84e55', background: 'none', border: 'none', cursor: 'pointer', padding: '6px 0', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>Clear all</button>
            </div>
          </div>
        )}

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5' }}>
                <div className="skeleton" style={{ height: 22, width: '40%', borderRadius: 4, marginBottom: 10 }} />
                <div className="skeleton" style={{ height: 16, width: '70%', borderRadius: 4, marginBottom: 6 }} />
                <div className="skeleton" style={{ height: 16, width: '25%', borderRadius: 4 }} />
              </div>
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🚌</div>
            <h3 style={{ fontSize: 18, color: '#1d1d1d' }}>No buses found</h3>
            <p style={{ fontSize: 13, color: '#6f6f6f', marginTop: 4 }}>Try different dates or routes</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {sorted.map((bus, i) => (
              <div key={bus._id} className="rb-card" style={{ padding: 16, animation: `riseIn 0.45s cubic-bezier(.16,1,.3,1) both`, animationDelay: `${i*40}ms` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ minWidth: 160 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 700, color: '#1d1d1d' }}>{bus.name}</h3>
                    <p style={{ fontSize: 12, color: '#6f6f6f' }}>{bus.busType}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <HiStar style={{ color: '#f5a623', fontSize: 13 }} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: '#1d1d1d' }}>{bus.rating}</span>
                      <span style={{ fontSize: 11, color: '#bbb' }}>({bus.totalReviews})</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 20, flex: 1, justifyContent: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d' }}>{bus.departure.time}</div>
                      <div style={{ fontSize: 11, color: '#6f6f6f' }}>{bus.departure.city}</div>
                    </div>
                    <div style={{ flex: 1, maxWidth: 120, textAlign: 'center' }}>
                      <div style={{ fontSize: 11, color: '#bbb', marginBottom: 2 }}>{bus.duration}</div>
                      <div style={{ height: 2, background: '#eee', borderRadius: 1, position: 'relative' }}>
                        <div style={{ position: 'absolute', left: '50%', top: -3, width: 8, height: 8, borderRadius: '50%', background: '#d84e55', transform: 'translateX(-50%)' }} />
                      </div>
                      <div style={{ fontSize: 10, color: '#ccc', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{bus.amenities?.slice(0,2).join(' · ')}</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d' }}>{bus.arrival.time}</div>
                      <div style={{ fontSize: 11, color: '#6f6f6f' }}>{bus.arrival.city}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 20, fontWeight: 700, color: '#1d1d1d' }}>₹{bus.fare}</div>
                      <div style={{ fontSize: 11, color: '#6f6f6f' }}>starting from</div>
                    </div>
                    <button className="rb-btn-sm" onClick={() => { setSelectedBus(bus); navigate(`/bus/${bus._id}/seats`) }}>View Seats</button>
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
