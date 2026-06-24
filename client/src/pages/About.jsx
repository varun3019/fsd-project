import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 40, paddingBottom: 40, maxWidth: 720 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', marginBottom: 20, textDecoration: 'none' }}>← Back to Home</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1d1d1d', marginBottom: 16 }}>About redBus</h1>
        <div style={{ background: '#fff', borderRadius: 8, padding: 24, border: '1px solid #e5e5e5', lineHeight: 1.7, color: '#444', fontSize: 14 }}>
          <p style={{ marginBottom: 16 }}>redBus is India's largest online bus ticket booking platform, serving over 56 million satisfied customers since 2006. We partner with 5200+ bus operators across 730000+ routes to provide seamless travel experiences.</p>
          <p style={{ marginBottom: 16 }}>Our commitment to innovation has made bus travel simple, reliable, and accessible. With features like live bus tracking, flexible ticketing, and instant refunds, we ensure a world-class booking experience.</p>
          <p style={{ marginBottom: 16 }}>Headquartered in Bangalore, India, redBus operates in multiple countries including Singapore, Malaysia, Indonesia, Peru, and Colombia. We are part of the MakeMyTrip Group.</p>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1d1d1d', margin: '24px 0 12px' }}>Our Mission</h2>
          <p>To make bus travel the preferred mode of transportation for millions by providing convenient, affordable, and delightful booking experiences.</p>
        </div>
      </div>
    </div>
  )
}
