import { useState } from 'react'
import { Link } from 'react-router-dom'

const faqs = [
  { q: 'How can I book a bus ticket on redBus?', a: 'Simply enter your source and destination cities, select your travel date, browse available buses, choose a seat, fill in passenger details, and complete payment.' },
  { q: 'Can I cancel my bus ticket?', a: 'Yes, you can cancel your bus ticket online. Cancellation policies vary by bus operator. Most operators offer free cancellation up to 6-24 hours before departure.' },
  { q: 'How will I get my ticket after booking?', a: 'Your ticket will be sent to your email and phone via SMS. You can also view all your bookings under "My Bookings" section.' },
  { q: 'What is the Primo bus service?', a: 'Primo buses are top-rated operators that meet strict quality standards — punctuality, comfort, cleanliness, and customer service.' },
  { q: 'Can I modify my booking date?', a: 'Yes, if you have selected a Flexi ticket, you can modify your travel date up to 8 hours before departure.' },
  { q: 'How do I get a refund?', a: 'Refunds are processed automatically after cancellation. Instant refunds are available for eligible bookings.' },
  { q: 'Is it safe to pay online?', a: 'Absolutely. We use industry-standard encryption and secure payment gateways like Razorpay to protect your data.' },
  { q: 'How can I track my bus?', a: 'Buses with live tracking feature show a "Track" button in your booking details. You can see the bus location in real-time.' },
]

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 40, paddingBottom: 40, maxWidth: 720 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', marginBottom: 20, textDecoration: 'none' }}>← Back to Home</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1d1d1d', marginBottom: 20 }}>Frequently Asked Questions</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 8, border: '1px solid #e5e5e5', overflow: 'hidden' }}>
              <button onClick={() => setOpenIdx(openIdx === i ? null : i)}
                style={{ width: '100%', padding: '14px 16px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'Inter, sans-serif', fontSize: 14, fontWeight: 600, color: '#1d1d1d', textAlign: 'left' }}
              >
                {faq.q}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6f6f6f" strokeWidth="2" style={{ transition: 'transform .2s ease', transform: openIdx === i ? 'rotate(180deg)' : 'none', flexShrink: 0 }}><path d="m6 9 6 6 6-6"/></svg>
              </button>
              {openIdx === i && (
                <div style={{ padding: '0 16px 14px', fontSize: 14, color: '#555', lineHeight: 1.6 }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
