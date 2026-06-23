import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { HiArrowLeft, HiInformationCircle } from 'react-icons/hi'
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

  const isSleeper = busMeta.type?.includes('Sleeper')
  const decks = isSleeper ? ['U', 'L'] : ['']
  const seatsByDeck = decks.map(d => ({ deck: d, seats: seats.filter(s => s.number.startsWith(d)) }))

  const toggleSeat = (seat) => {
    if (seat.status === 'booked') return
    setSelectedSeats(selectedSeats.find(s => s.number === seat.number) ? selectedSeats.filter(s => s.number !== seat.number) : [...selectedSeats, seat])
  }

  const totalAmt = selectedSeats.reduce((s, x) => s + x.price, 0)

  const proceed = () => {
    if (selectedSeats.length === 0) { toast.error('Select at least one seat'); return }
    setPassengers(selectedSeats.map(s => ({ seatNumber: s.number, name: '', age: '', gender: 'Male' })))
    navigate('/checkout')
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
          <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
              <HiInformationCircle style={{ color: '#d84e55' }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: '#1d1d1d' }}>Select your seats</span>
              <span style={{ fontSize: 11, color: '#6f6f6f', marginLeft: 'auto' }}>{selectedSeats.length} selected</span>
            </div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 12, color: '#6f6f6f' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, border: '2px solid #ddd', display: 'inline-block' }} /> Available</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#d84e55', display: 'inline-block' }} /> Selected</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#eee', display: 'inline-block' }} /> Booked</span>
            </div>
            {seatsByDeck.map((deck) => deck.seats.length > 0 && (
              <div key={deck.deck} style={{ marginBottom: 16 }}>
                {isSleeper && <h4 style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em', marginBottom: 8 }}>{deck.deck === 'U' ? 'Upper Deck' : 'Lower Deck'}</h4>}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
                  {deck.seats.map(seat => {
                    const sel = selectedSeats.find(s => s.number === seat.number)
                    return (
                      <button key={seat.number} onClick={() => toggleSeat(seat)} disabled={seat.status === 'booked'}
                        style={{ padding: '10px 0', borderRadius: 4, fontSize: 12, fontWeight: 600, fontFamily: 'Inter, sans-serif', border: seat.status === 'booked' ? '1px solid #e5e5e5' : sel ? '1px solid #d84e55' : '2px solid #eee', background: seat.status === 'booked' ? '#f7f7f7' : sel ? '#d84e55' : '#fff', color: seat.status === 'booked' ? '#ccc' : sel ? '#fff' : '#1d1d1d', cursor: seat.status === 'booked' ? 'not-allowed' : 'pointer', textDecoration: seat.status === 'booked' ? 'line-through' : 'none', transition: 'transform .18s cubic-bezier(.16,1,.3,1), background-color .15s ease', willChange: 'transform' }}
                        onMouseEnter={e => { if (seat.status !== 'booked' && !sel) { e.target.style.borderColor = '#d84e55'; e.target.style.transform = 'translateY(-1px)' } }}
                        onMouseLeave={e => { if (seat.status !== 'booked' && !sel) { e.target.style.borderColor = '#eee'; e.target.style.transform = 'none' } }}
                        onMouseDown={e => { if (seat.status !== 'booked') e.target.style.transform = 'scale(.95)' }}
                        onMouseUp={e => { if (seat.status !== 'booked') e.target.style.transform = 'none' }}
                      >{seat.number.replace(/^[UL]/, '')}</button>
                    )
                  })}
                </div>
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
