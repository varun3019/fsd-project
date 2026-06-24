import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import useBookingStore from '../store/bookingStore'
import useAuthStore from '../store/authStore'

export default function Checkout() {
  const navigate = useNavigate()
  const { selectedBus, selectedTrain, selectedSeats, passengers, setPassengers, createBooking, verifyPayment, loading } = useBookingStore()
  const { user } = useAuthStore()
  const [contact, setContact] = useState({ phone: user?.phone || '', email: user?.email || '' })

  if ((!selectedBus && !selectedTrain) || selectedSeats.length === 0) { navigate('/'); return null }

  const vehicle = selectedBus || selectedTrain
  const isTrain = !!selectedTrain

  const updatePassenger = (i, field, val) => { const u = [...passengers]; u[i] = { ...u[i], [field]: val }; setPassengers(u) }
  const totalAmt = selectedSeats.reduce((s, x) => s + x.price, 0)

  const handlePay = async () => {
    if (!user) { toast.error('Please sign in'); navigate('/login'); return }
    if (passengers.some(p => !p.name || !p.age)) { toast.error('Fill all passenger details'); return }
    if (!contact.phone || !contact.email) { toast.error('Provide contact details'); return }
    try {
      const bookingPayload = {
        seats: selectedSeats.map(s => s.number),
        passengers: passengers.map(p => ({ ...p, age: Number(p.age) })),
        boardingPoint: vehicle.departure?.station || vehicle.departure?.address || vehicle.departure?.city,
        dropPoint: vehicle.arrival?.station || vehicle.arrival?.address || vehicle.arrival?.city,
        contact,
      }
      if (isTrain) bookingPayload.trainId = selectedTrain._id
      else bookingPayload.busId = selectedBus._id

      const data = await createBooking(bookingPayload)
      if (data.razorpayOrder?.id) {
        const opts = {
          key: import.meta.env.VITE_RAZORPAY_KEY || '', amount: data.razorpayOrder.amount,
          currency: data.razorpayOrder.currency, name: 'redBus Clone',
          description: `Booking ${data.booking.bookingId}`, order_id: data.razorpayOrder.id,
          handler: async (res) => {
            try { await verifyPayment({ bookingId: data.booking.bookingId, ...res }); toast.success('Booking confirmed!'); navigate(`/booking/${data.booking.bookingId}`) }
            catch { toast.error('Payment verification failed') }
          },
          prefill: { name: user.name, email: contact.email, contact: contact.phone }, theme: { color: '#d84e55' },
        }
        const rzp = new window.Razorpay(opts)
        rzp.on('payment.failed', () => toast.error('Payment failed')); rzp.open()
      } else { toast.success('Booking confirmed!'); navigate(`/booking/${data.booking.bookingId}`) }
    } catch (err) { toast.error(err.response?.data?.message || 'Something went wrong') }
  }

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 24, paddingBottom: 40 }}>
        <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 16, padding: 0, fontFamily: 'Inter, sans-serif', transition: 'color .15s ease' }}
          onMouseEnter={e => e.target.style.color = '#d84e55'} onMouseLeave={e => e.target.style.color = '#6f6f6f'}
        >← Back to seats</button>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#1d1d1d', marginBottom: 20 }}>Complete Booking</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5' }}>
              <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1d1d1d', marginBottom: 14 }}>Passenger Details</h2>
              {passengers.map((p, i) => (
                <div key={i} style={{ padding: 12, background: '#f7f7f7', borderRadius: 4, marginBottom: 10 }}>
                  <p style={{ fontSize: 11, color: '#6f6f6f', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.03em', marginBottom: 8 }}>Passenger {i+1} — Seat {p.seatNumber}</p>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 80px 1fr', gap: 8 }}>
                    <input type="text" placeholder="Full Name" value={p.name} onChange={e => updatePassenger(i, 'name', e.target.value)}
                      style={{ padding: '6px 10px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 13, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                      onFocus={e => e.target.style.borderColor = '#d84e55'} onBlur={e => e.target.style.borderColor = '#e5e5e5'}
                    />
                    <input type="number" placeholder="Age" value={p.age} onChange={e => updatePassenger(i, 'age', e.target.value)}
                      style={{ padding: '6px 10px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 13, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                      onFocus={e => e.target.style.borderColor = '#d84e55'} onBlur={e => e.target.style.borderColor = '#e5e5e5'}
                    />
                    <select value={p.gender} onChange={e => updatePassenger(i, 'gender', e.target.value)}
                      style={{ padding: '6px 10px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 13, outline: 'none', background: '#fff', cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}
                    ><option>Male</option><option>Female</option><option>Other</option></select>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5' }}>
              <h2 style={{ fontSize: 15, fontWeight: 700, color: '#1d1d1d', marginBottom: 14 }}>Contact Details</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <input type="tel" placeholder="Phone Number" value={contact.phone} onChange={e => setContact({ ...contact, phone: e.target.value })}
                  style={{ padding: '8px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 13, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                  onFocus={e => e.target.style.borderColor = '#d84e55'} onBlur={e => e.target.style.borderColor = '#e5e5e5'}
                />
                <input type="email" placeholder="Email Address" value={contact.email} onChange={e => setContact({ ...contact, email: e.target.value })}
                  style={{ padding: '8px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 13, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                  onFocus={e => e.target.style.borderColor = '#d84e55'} onBlur={e => e.target.style.borderColor = '#e5e5e5'}
                />
              </div>
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5', position: 'sticky', top: 90 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1d1d1d', marginBottom: 12 }}>Fare Summary</h3>
            {selectedSeats.map(s => (
              <div key={s.number} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '4px 0', color: '#555' }}>
                <span>{isTrain ? 'Berth' : 'Seat'} {s.number}</span><span>₹{s.price}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid #e5e5e5', marginTop: 8, paddingTop: 8, display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 700, color: '#1d1d1d' }}>Total</span><span style={{ fontSize: 18, fontWeight: 700, color: '#1d1d1d' }}>₹{totalAmt}</span>
            </div>
            <button className="rb-btn-sm" style={{ width: '100%', padding: '12px 0', fontSize: 14, marginTop: 16, opacity: loading ? 0.5 : 1 }} disabled={loading} onClick={handlePay}>
              {loading ? 'Processing...' : `Pay ₹${totalAmt}`}
            </button>
            <p style={{ fontSize: 11, color: '#bbb', textAlign: 'center', marginTop: 8 }}>Secure payment via Razorpay</p>
          </div>
        </div>
      </div>
    </div>
  )
}
