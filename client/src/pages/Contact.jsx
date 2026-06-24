import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { toast.error('Please fill all fields'); return }
    toast.success('Message sent! We will get back to you soon.')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 40, paddingBottom: 40, maxWidth: 600 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', marginBottom: 20, textDecoration: 'none' }}>← Back to Home</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1d1d1d', marginBottom: 16 }}>Contact Us</h1>
        <div style={{ background: '#fff', borderRadius: 8, padding: 24, border: '1px solid #e5e5e5' }}>
          <div style={{ marginBottom: 20, fontSize: 14, color: '#555', lineHeight: 1.6 }}>
            <p style={{ marginBottom: 8 }}><strong>Customer Support:</strong> 24/7 helpline available</p>
            <p style={{ marginBottom: 8 }}><strong>Email:</strong> support@redbus.in</p>
            <p style={{ marginBottom: 8 }}><strong>Phone:</strong> +91 806-123-4567</p>
            <p><strong>Address:</strong> Redbus India Pvt Ltd, 1st Floor, Tower A, Embassy Tech Village, Outer Ring Road, Bangalore – 560103</p>
          </div>
          <hr style={{ border: 'none', borderTop: '1px solid #e5e5e5', margin: '16px 0' }} />
          <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1d1d1d', marginBottom: 14 }}>Send us a message</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input type="text" placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              style={{ padding: '10px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif' }}
              onFocus={e => e.target.style.borderColor = '#d84e55'} onBlur={e => e.target.style.borderColor = '#e5e5e5'}
            />
            <input type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
              style={{ padding: '10px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif' }}
              onFocus={e => e.target.style.borderColor = '#d84e55'} onBlur={e => e.target.style.borderColor = '#e5e5e5'}
            />
            <textarea placeholder="Your Message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={5}
              style={{ padding: '10px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif', resize: 'vertical' }}
              onFocus={e => e.target.style.borderColor = '#d84e55'} onBlur={e => e.target.style.borderColor = '#e5e5e5'}
            />
            <button type="submit" className="rb-btn-sm" style={{ alignSelf: 'flex-start', padding: '10px 28px' }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  )
}
