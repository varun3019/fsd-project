import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import useAuthStore from '../store/authStore'

export default function Signup() {
  const navigate = useNavigate()
  const { signup, loading } = useAuthStore()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return }
    try { await signup(form.name, form.email, form.phone, form.password); toast.success('Account created!'); navigate('/') }
    catch (err) { toast.error(err.response?.data?.message || 'Signup failed') }
  }

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f7f7f7' }}>
      <div style={{ width: '100%', maxWidth: 400, margin: '0 16px' }}>
        <div style={{ background: '#fff', borderRadius: 8, padding: 32, border: '1px solid #e5e5e5' }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <svg width="80" height="53" viewBox="0 0 100 66" style={{ margin: '0 auto 16px', display: 'block' }}>
              <path d="M22.082 65.2c4.408 0 7.41-2.142 7.41-5.6 0-2.57-1.758-4.356-5.012-5.18h.532c3.254-.852 5.208-2.638 5.208-5.208 0-3.458-3.002-5.6-7.41-5.6H4.002V65.2h18.08Zm-3.002-13.422c1.898 0 3.086.824 3.086 2.136 0 1.312-1.188 2.136-3.086 2.136h-7.27v-4.272h7.27Zm.42 9.992c2.066 0 3.338.88 3.338 2.22 0 1.34-1.272 2.22-3.339 2.22h-7.69v-4.44h7.69Z" fill="#D84E55"/>
              <path d="M34.356 65.2V43.988h7.522c2.458 0 4.525.392 6.202 1.176 1.704.756 3.002 1.876 3.892 3.36.89 1.484 1.34 3.192 1.34 5.124 0 1.932-.45 3.626-1.34 5.08-.89 1.428-2.188 2.52-3.892 3.276-1.704.756-3.77 1.134-6.202 1.134h-4.2l2.03-2.058V65.2h-5.352Zm1.96-10.528h6.398c1.82 0 3.164-.448 4.032-1.344.868-.896 1.302-2.156 1.302-3.78 0-1.624-.434-2.884-1.302-3.78-.868-.924-2.212-1.386-4.032-1.386h-6.398v10.29Z" fill="#D84E55"/>
              <path d="M50.733 65.2v-5.292l4.816-13.244.21-.798V43.99h7.77V65.2h-5.488v-4.032l.476-6.16-.476 6.202v-11.508h-.238l-.756 2.702-4.48 12.74-3.528 9.996h-5.25l-3.528-9.996-4.48-12.74-.756-2.702h-.238v11.508l-.476-6.202.476 6.16V65.2h-5.488V43.99h7.77l.21.798 4.816 13.244v5.292h-.168l-.378-2.45v2.45h5.04Z" fill="#D84E55"/>
            </svg>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: '#1d1d1d' }}>Create account</h1>
            <p style={{ fontSize: 13, color: '#6f6f6f', marginTop: 4 }}>Join redBus for a smooth travel experience</p>
          </div>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label style={{ fontSize: 12, color: '#555', fontWeight: 600, marginBottom: 4, display: 'block' }}>Full Name</label>
              <input type="text" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="John Doe"
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                onFocus={e => e.target.style.borderColor = '#d84e55'}
                onBlur={e => e.target.style.borderColor = '#e5e5e5'}
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div>
                <label style={{ fontSize: 12, color: '#555', fontWeight: 600, marginBottom: 4, display: 'block' }}>Email</label>
                <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                  onFocus={e => e.target.style.borderColor = '#d84e55'}
                  onBlur={e => e.target.style.borderColor = '#e5e5e5'}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, color: '#555', fontWeight: 600, marginBottom: 4, display: 'block' }}>Phone</label>
                <input type="tel" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  style={{ width: '100%', padding: '10px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                  onFocus={e => e.target.style.borderColor = '#d84e55'}
                  onBlur={e => e.target.style.borderColor = '#e5e5e5'}
                />
              </div>
            </div>
            <div>
              <label style={{ fontSize: 12, color: '#555', fontWeight: 600, marginBottom: 4, display: 'block' }}>Password</label>
              <input type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                placeholder="At least 6 characters"
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #e5e5e5', borderRadius: 4, fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif', transition: 'border-color .15s ease' }}
                onFocus={e => e.target.style.borderColor = '#d84e55'}
                onBlur={e => e.target.style.borderColor = '#e5e5e5'}
              />
            </div>
            <button type="submit" disabled={loading} className="rb-btn" style={{
              width: '100%', justifyContent: 'center', opacity: loading ? 0.6 : 1, fontSize: 15
            }}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <p style={{ textAlign: 'center', fontSize: 13, color: '#6f6f6f', marginTop: 20 }}>
            Already have an account? <Link to="/login" style={{ color: '#d84e55', fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
