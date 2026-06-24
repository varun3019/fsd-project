import { Link } from 'react-router-dom'

export default function Terms() {
  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 40, paddingBottom: 40, maxWidth: 720 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', marginBottom: 20, textDecoration: 'none' }}>← Back to Home</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1d1d1d', marginBottom: 16 }}>Terms & Conditions</h1>
        <div style={{ background: '#fff', borderRadius: 8, padding: 24, border: '1px solid #e5e5e5', fontSize: 14, color: '#444', lineHeight: 1.7 }}>
          <p style={{ marginBottom: 16 }}><strong>Last updated:</strong> January 2024</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>1. Acceptance of Terms</h2>
          <p style={{ marginBottom: 12 }}>By using redBus, you agree to these terms. If you do not agree, please do not use our services.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>2. Booking & Payment</h2>
          <p style={{ marginBottom: 12 }}>All bookings are subject to availability. Payment must be completed at the time of booking. Prices are subject to change without notice.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>3. Cancellation & Refund</h2>
          <p style={{ marginBottom: 12 }}>Cancellation policies vary by operator. Refunds are processed as per the operator's policy and may take 5-7 business days to reflect.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>4. User Responsibilities</h2>
          <p style={{ marginBottom: 12 }}>Users must provide accurate information. Any misuse of the platform may result in account termination.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>5. Limitation of Liability</h2>
          <p>redBus acts as an intermediary and is not liable for any loss, delay, or inconvenience caused by bus operators.</p>
        </div>
      </div>
    </div>
  )
}
