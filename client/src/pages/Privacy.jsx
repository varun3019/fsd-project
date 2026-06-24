import { Link } from 'react-router-dom'

export default function Privacy() {
  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 40, paddingBottom: 40, maxWidth: 720 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', marginBottom: 20, textDecoration: 'none' }}>← Back to Home</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1d1d1d', marginBottom: 16 }}>Privacy Policy</h1>
        <div style={{ background: '#fff', borderRadius: 8, padding: 24, border: '1px solid #e5e5e5', fontSize: 14, color: '#444', lineHeight: 1.7 }}>
          <p style={{ marginBottom: 16 }}><strong>Last updated:</strong> January 2024</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>1. Information We Collect</h2>
          <p style={{ marginBottom: 12 }}>We collect personal information such as your name, email, phone number, and payment details when you book a ticket. We also collect usage data to improve our services.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>2. How We Use Your Information</h2>
          <p style={{ marginBottom: 12 }}>Your information is used to process bookings, send confirmations, provide customer support, and improve our platform. We do not sell your data to third parties.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>3. Data Security</h2>
          <p style={{ marginBottom: 12 }}>We implement industry-standard security measures including SSL encryption to protect your personal information.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>4. Cookies</h2>
          <p style={{ marginBottom: 12 }}>We use cookies to enhance your browsing experience. You can control cookie settings in your browser.</p>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', margin: '20px 0 8px' }}>5. Contact Us</h2>
          <p>If you have questions about this policy, please contact us at privacy@redbus.in.</p>
        </div>
      </div>
    </div>
  )
}
