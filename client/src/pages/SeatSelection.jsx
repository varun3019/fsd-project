import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { HiArrowLeft } from 'react-icons/hi'
import useBookingStore from '../store/bookingStore'
import api from '../utils/api'

export default function SeatSelection() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { selectedBus, setSelectedBus, selectedSeats, setSelectedSeats, setPassengers } = useBookingStore()
  const [seats, setSeats] = useState([])
  const [busMeta, setBusMeta] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const [busRes, seatsRes] = await Promise.all([api.get(`/buses/${id}`), api.get(`/buses/${id}/seats`)])
        setSelectedBus(busRes.data.bus)
        setSeats(seatsRes.data.seats)
        setBusMeta({ name: seatsRes.data.busName, type: seatsRes.data.busType })
      } catch { toast.error('Failed to load bus details') }
      finally { setLoading(false) }
    })()
  }, [id])

  const isSleeper = busMeta.type?.includes('Sleeper') || busMeta.type?.includes('Multi-Axle') || busMeta.type?.includes('Benz')
  const decks = isSleeper ? ['U', 'L'] : ['']

  const getColumn = (seatNum) => {
    const num = parseInt(seatNum.replace(/^[UL]/, ''), 10)
    return (num - 1) % 4
  }

  const seatsByDeck = decks.map(d => ({
    deck: d,
    seats: seats.filter(s => s.number.startsWith(d))
  }))

  const toggleSeat = (seat) => {
    if (seat.status === 'booked') return
    setSelectedSeats(selectedSeats.find(s => s.number === seat.number)
      ? selectedSeats.filter(s => s.number !== seat.number)
      : [...selectedSeats, seat])
  }

  const totalAmt = selectedSeats.reduce((s, x) => s + x.price, 0)

  const proceed = () => {
    if (selectedSeats.length === 0) { toast.error('Select at least one seat'); return }
    setPassengers(selectedSeats.map(s => ({ seatNumber: s.number, name: '', age: '', gender: 'Male' })))
    navigate('/checkout')
  }

  const renderSeat = (seat) => {
    const sel = selectedSeats.find(s => s.number === seat.number)
    const isBooked = seat.status === 'booked'
    return (
      <button key={seat.number} onClick={() => toggleSeat(seat)} disabled={isBooked}
        title={`Seat ${seat.number} - ₹${seat.price}`}
        style={{
          width: 42, height: 42, borderRadius: 6, fontSize: 11, fontWeight: 700, fontFamily: 'Inter, sans-serif',
          border: isBooked ? '1px solid #e0e0e0'
            : sel ? '2px solid #d84e55'
            : '2px solid #d0d0d0',
          background: isBooked ? '#e8e8e8'
            : sel ? '#d84e55'
            : '#f5f5f5',
          color: isBooked ? '#bbb'
            : sel ? '#fff'
            : '#1d1d1d',
          cursor: isBooked ? 'not-allowed' : 'pointer',
          textDecoration: isBooked ? 'line-through' : 'none',
          transition: 'transform .15s cubic-bezier(.16,1,.3,1), background-color .15s ease',
          willChange: 'transform', display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: isBooked ? 'none' : '0 1px 3px rgba(0,0,0,.08)',
        }}
        onMouseEnter={e => { if (!isBooked && !sel) { e.target.style.borderColor = '#d84e55'; e.target.style.transform = 'translateY(-2px)' } }}
        onMouseLeave={e => { if (!isBooked && !sel) { e.target.style.borderColor = '#d0d0d0'; e.target.style.transform = 'none' } }}
        onMouseDown={e => { if (!isBooked) e.target.style.transform = 'scale(.92)' }}
        onMouseUp={e => { if (!isBooked) e.target.style.transform = 'none' }}
      >{seat.number.replace(/^[UL]/, '')}</button>
    )
  }

  const renderBusLayout = (deckSeats) => {
    if (deckSeats.length === 0) return null
    const rows = []
    const sorted = [...deckSeats].sort((a, b) => {
      const na = parseInt(a.number.replace(/^[UL]/, ''), 10)
      const nb = parseInt(b.number.replace(/^[UL]/, ''), 10)
      return na - nb
    })
    for (let i = 0; i < sorted.length; i += 4) {
      rows.push(sorted.slice(i, i + 4))
    }
    return (
      <div style={{
        background: '#fff', border: '2px solid #ccc', borderRadius: 16, padding: '20px 24px',
        position: 'relative', maxWidth: 400, margin: '0 auto'
      }}>
        <div style={{
          position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)',
          background: '#d84e55', color: '#fff', fontSize: 10, fontWeight: 700,
          padding: '2px 16px', borderRadius: '0 0 8px 8px', textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>Front</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 2, marginBottom: 16, paddingTop: 8 }}>
          <svg width="60" height="30" viewBox="0 0 60 30"><circle cx="15" cy="15" r="8" fill="#ddd"/><circle cx="45" cy="15" r="8" fill="#ddd"/><rect x="8" y="5" width="14" height="20" rx="3" fill="#333"/><rect x="38" y="5" width="14" height="20" rx="3" fill="#333"/></svg>
        </div>
        {rows.map((row, ri) => (
          <div key={ri} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6, justifyContent: 'center' }}>
            <div style={{ fontSize: 10, color: '#bbb', width: 16, textAlign: 'center', flexShrink: 0 }}>{ri + 1}</div>
            <div style={{ display: 'flex', gap: 5 }}>{row.slice(0, 2).map(s => renderSeat(s))}</div>
            <div style={{ width: 20, flexShrink: 0, fontSize: 10, color: '#ddd', textAlign: 'center' }}>|</div>
            <div style={{ display: 'flex', gap: 5 }}>{row.slice(2, 4).map(s => renderSeat(s))}</div>
            <div style={{ fontSize: 10, color: '#bbb', width: 16, textAlign: 'center', flexShrink: 0 }}>{ri + 1}</div>
          </div>
        ))}
        <div style={{
          position: 'absolute', bottom: -1, right: '30%',
          background: '#d84e55', color: '#fff', fontSize: 9, fontWeight: 700,
          padding: '2px 12px', borderRadius: '8px 8px 0 0', textTransform: 'uppercase'
        }}>Door</div>
      </div>
    )
  }

  if (loading) return (
    <div className="content-wrap" style={{ paddingTop: 24 }}>
      <div className="skeleton" style={{ height: 28, width: 200, borderRadius: 4, marginBottom: 16 }} />
      <div className="skeleton" style={{ height: 300, borderRadius: 8 }} />
    </div>
  )

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 24, paddingBottom: 40 }}>
        <button onClick={() => navigate(-1)}
          style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 16, padding: 0, fontFamily: 'Inter, sans-serif', transition: 'color .15s ease' }}
          onMouseEnter={e => e.target.style.color = '#d84e55'}
          onMouseLeave={e => e.target.style.color = '#6f6f6f'}
        ><HiArrowLeft /> Back to results</button>

        {selectedBus && (
          <div style={{ background: '#fff', borderRadius: 8, padding: 16, border: '1px solid #e5e5e5', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div><h2 style={{ fontSize: 18, fontWeight: 700, color: '#1d1d1d' }}>{selectedBus.name}</h2><p style={{ fontSize: 12, color: '#6f6f6f' }}>{selectedBus.busType}</p></div>
              <div style={{ display: 'flex', gap: 24, fontSize: 13 }}>
                <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 700, color: '#1d1d1d' }}>{selectedBus.departure.time}</div><div style={{ color: '#6f6f6f' }}>{selectedBus.departure.city}</div></div>
                <div style={{ color: '#ccc', display: 'flex', alignItems: 'center' }}>→</div>
                <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 700, color: '#1d1d1d' }}>{selectedBus.arrival.time}</div><div style={{ color: '#6f6f6f' }}>{selectedBus.arrival.city}</div></div>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, alignItems: 'start' }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e5e5e5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#1d1d1d' }}>Select your seats</span>
              <span style={{ fontSize: 11, color: '#6f6f6f', marginLeft: 'auto' }}>{selectedSeats.length} selected</span>
            </div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 12, color: '#6f6f6f', justifyContent: 'center' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#f5f5f5', border: '2px solid #d0d0d0', display: 'inline-block' }} /> Available</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#d84e55', display: 'inline-block' }} /> Selected</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#e8e8e8', border: '1px solid #e0e0e0', display: 'inline-block' }} /> Booked</span>
            </div>

            {seatsByDeck.map((deck) => (
              <div key={deck.deck} style={{ marginBottom: 24 }}>
                {isSleeper && (
                  <h4 style={{
                    fontSize: 12, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700,
                    letterSpacing: '.03em', marginBottom: 12, textAlign: 'center',
                    background: '#f7f7f7', borderRadius: 6, padding: '6px 0'
                  }}>
                    {deck.deck === 'U' ? 'Upper Deck' : 'Lower Deck'}
                  </h4>
                )}
                {renderBusLayout(deck.seats)}
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5', position: 'sticky', top: 90 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1d1d1d', marginBottom: 12 }}>Booking Summary</h3>
            {selectedSeats.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '24px 0', color: '#ccc' }}><div style={{ fontSize: 32, marginBottom: 8 }}>🪑</div><p style={{ fontSize: 12 }}>No seats selected</p></div>
            ) : (
              <div style={{ marginBottom: 16 }}>
                {selectedSeats.map(s => (
                  <div key={s.number} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, borderBottom: '1px solid #f7f7f7' }}>
                    <span style={{ color: '#555' }}>Seat {s.number}</span><span style={{ fontWeight: 600, color: '#1d1d1d' }}>₹{s.price}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, marginTop: 6, borderTop: '1px solid #e5e5e5' }}>
                  <span style={{ fontWeight: 700, color: '#1d1d1d' }}>Total</span><span style={{ fontSize: 18, fontWeight: 700, color: '#1d1d1d' }}>₹{totalAmt}</span>
                </div>
              </div>
            )}
            <button className="rb-btn-sm" style={{ width: '100%', padding: '12px 0', fontSize: 14, opacity: selectedSeats.length === 0 ? 0.5 : 1 }} disabled={selectedSeats.length === 0} onClick={proceed}>Continue</button>
            <p style={{ fontSize: 11, color: '#bbb', textAlign: 'center', marginTop: 8 }}>Free cancellation up to 6 hours before departure</p>
          </div>
        </div>
      </div>
    </div>
  )
}
