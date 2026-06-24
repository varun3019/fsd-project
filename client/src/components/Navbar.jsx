import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuthStore from '../store/authStore'

const BusSvg = () => (
  <svg width="100" height="66" viewBox="0 0 100 66" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.082 65.2c4.408 0 7.41-2.142 7.41-5.6 0-2.57-1.758-4.356-5.012-5.18h.532c3.254-.852 5.208-2.638 5.208-5.208 0-3.458-3.002-5.6-7.41-5.6H4.002V65.2h18.08Zm-3.002-13.422c1.898 0 3.086.824 3.086 2.136 0 1.312-1.188 2.136-3.086 2.136h-7.27v-4.272h7.27Zm.42 9.992c2.066 0 3.338.88 3.338 2.22 0 1.34-1.272 2.22-3.339 2.22h-7.69v-4.44h7.69Z" fill="#D84E55"/>
    <path d="M34.356 65.2V43.988h7.522c2.458 0 4.525.392 6.202 1.176 1.704.756 3.002 1.876 3.892 3.36.89 1.484 1.34 3.192 1.34 5.124 0 1.932-.45 3.626-1.34 5.08-.89 1.428-2.188 2.52-3.892 3.276-1.704.756-3.77 1.134-6.202 1.134h-4.2l2.03-2.058V65.2h-5.352Zm1.96-10.528h6.398c1.82 0 3.164-.448 4.032-1.344.868-.896 1.302-2.156 1.302-3.78 0-1.624-.434-2.884-1.302-3.78-.868-.924-2.212-1.386-4.032-1.386h-6.398v10.29Z" fill="#D84E55"/>
    <path d="M50.733 65.2v-5.292l4.816-13.244.21-.798V43.99h7.77V65.2h-5.488v-4.032l.476-6.16-.476 6.202v-11.508h-.238l-.756 2.702-4.48 12.74-3.528 9.996h-5.25l-3.528-9.996-4.48-12.74-.756-2.702h-.238v11.508l-.476-6.202.476 6.16V65.2h-5.488V43.99h7.77l.21.798 4.816 13.244v5.292h-.168l-.378-2.45v2.45h5.04Z" fill="#D84E55"/>
  </svg>
)

const TrainSvg = () => (
  <svg width="100" height="66" viewBox="0 0 100 66" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.5 55.5c0 2.5 2 4.5 4.5 4.5h66c2.5 0 4.5-2 4.5-4.5v-40c0-2.5-2-4.5-4.5-4.5h-66c-2.5 0-4.5 2-4.5 4.5v40Z" fill="#D84E55"/>
    <path d="M25 45c0 3.3 2.7 6 6 6h38c3.3 0 6-2.7 6-6V25c0-3.3-2.7-6-6-6H31c-3.3 0-6 2.7-6 6v20Z" fill="#fff"/>
    <path d="M38 34c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4Zm16 0c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4Z" fill="#D84E55"/>
  </svg>
)

export default function Navbar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const [profileOpen, setProfileOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('bus')
  const ref = useRef(null)

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const tab = params.get('tab')
    if (tab === 'train') setActiveTab('train')
    else setActiveTab('bus')
  }, [location])

  useEffect(() => {
    const fn = (e) => { if (ref.current && !ref.current.contains(e.target)) setProfileOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  return (
    <>
      <div style={{
        background: '#fff', borderBottom: '1px solid #e5e5e5',
        position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 1px 4px rgba(0,0,0,.04)'
      }}>
        <div className="content-wrap" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          height: 72, padding: '0 16px', gap: 16
        }}>
          {/* Logo + Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {activeTab === 'bus' ? <BusSvg /> : <TrainSvg />}
            </Link>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, position: 'relative', height: 40, alignItems: 'center' }}>
              <button onClick={() => { setActiveTab('bus'); navigate('/?tab=bus') }}
                style={{
                  padding: '8px 20px',
                  fontSize: 15,
                  fontWeight: activeTab === 'bus' ? 700 : 500,
                  color: activeTab === 'bus' ? '#d63941' : '#3e3e52',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'color 0.2s ease',
                  letterSpacing: '-0.18px'
                }}
                onMouseEnter={e => { if (activeTab !== 'bus') e.target.style.color = '#1d1d1d' }}
                onMouseLeave={e => { if (activeTab !== 'bus') e.target.style.color = '#3e3e52' }}
              >
                Bus tickets
                {activeTab === 'bus' && (
                  <div style={{
                    position: 'absolute', bottom: -8, left: 0, right: 0,
                    height: 3, background: '#d84e55', borderRadius: '3px 3px 0 0',
                    transition: 'all 0.4s ease'
                  }} />
                )}
              </button>
              <button onClick={() => { setActiveTab('train'); navigate('/?tab=train') }}
                style={{
                  padding: '8px 20px',
                  fontSize: 15,
                  fontWeight: activeTab === 'train' ? 700 : 500,
                  color: activeTab === 'train' ? '#d63941' : '#3e3e52',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  fontFamily: 'Inter, sans-serif',
                  transition: 'color 0.2s ease',
                  letterSpacing: '-0.18px'
                }}
                onMouseEnter={e => { if (activeTab !== 'train') e.target.style.color = '#1d1d1d' }}
                onMouseLeave={e => { if (activeTab !== 'train') e.target.style.color = '#3e3e52' }}
              >
                Train tickets
                {activeTab === 'train' && (
                  <div style={{
                    position: 'absolute', bottom: -8, left: 0, right: 0,
                    height: 3, background: '#d84e55', borderRadius: '3px 3px 0 0',
                    transition: 'all 0.4s ease'
                  }} />
                )}
              </button>
            </div>
          </div>

          {/* Right side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Link to="/my-bookings" style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', fontSize: 14, color: '#3e3e52',
              fontWeight: 500, cursor: 'pointer', textDecoration: 'none',
              borderRadius: 4, transition: 'background 0.15s ease'
            }}
              onMouseEnter={e => e.target.style.background = '#f5f5f5'}
              onMouseLeave={e => e.target.style.background = 'transparent'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3e3e52" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
              Bookings
            </Link>
            <span style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', fontSize: 14, color: '#3e3e52',
              fontWeight: 500, cursor: 'default',
              borderRadius: 4,
            }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3e3e52" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
              Help
            </span>

            {user ? (
              <div ref={ref} style={{ position: 'relative' }}>
                <button onClick={() => setProfileOpen(!profileOpen)}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', fontSize: 14, fontWeight: 600, color: '#3e3e52', background: 'transparent', border: 'none', cursor: 'pointer', borderRadius: 4, transition: 'all 0.15s ease', fontFamily: 'Inter, sans-serif' }}
                  onMouseEnter={e => e.target.style.background = '#f5f5f5'}
                  onMouseLeave={e => { if (!profileOpen) e.target.style.background = 'transparent' }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3e3e52" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  {user.name.split(' ')[0]}
                </button>
                {profileOpen && (
                  <div style={{
                    position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                    background: '#fff', borderRadius: 8, boxShadow: '0 4px 20px rgba(0,0,0,.12)',
                    padding: '8px 0', minWidth: 200, zIndex: 200,
                    border: '1px solid #e5e5e5'
                  }}>
                    <div style={{ padding: '8px 16px', borderBottom: '1px solid #e5e5e5', marginBottom: 4 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: '#1d1d1d' }}>{user.name}</div>
                      <div style={{ fontSize: 12, color: '#6f6f6f' }}>{user.email}</div>
                    </div>
                    <Link to="/my-bookings" onClick={() => setProfileOpen(false)}
                      style={{ display: 'block', padding: '8px 16px', fontSize: 13, color: '#1d1d1d', cursor: 'pointer', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.target.style.background = '#f5f5f5'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >My Bookings</Link>
                    <button onClick={() => { logout(); navigate('/'); setProfileOpen(false) }}
                      style={{ display: 'block', width: '100%', textAlign: 'left', padding: '8px 16px', fontSize: 13, color: '#d84e55', cursor: 'pointer', border: 'none', background: 'transparent', transition: 'background 0.15s' }}
                      onMouseEnter={e => e.target.style.background = '#fde9ea'}
                      onMouseLeave={e => e.target.style.background = 'transparent'}
                    >Sign Out</button>
                  </div>
                )}
              </div>
            ) : (
              <button onClick={() => navigate('/login')}
                style={{
                  padding: '8px 20px', background: '#d84e55', color: '#fff',
                  border: 'none', borderRadius: 4, fontSize: 13, fontWeight: 700,
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  transition: 'transform 0.18s cubic-bezier(.16,1,.3,1), box-shadow 0.18s cubic-bezier(.16,1,.3,1), background-color 0.15s ease',
                  willChange: 'transform'
                }}
                onMouseEnter={e => { e.target.style.background = '#c43d44'; e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 4px 14px rgba(216,78,85,.35)' }}
                onMouseLeave={e => { e.target.style.background = '#d84e55'; e.target.style.transform = 'none'; e.target.style.boxShadow = 'none' }}
                onMouseDown={e => e.currentTarget.style.transform = 'scale(.97)'}
                onMouseUp={e => e.currentTarget.style.transform = 'none'}
              >LOGIN / SIGNUP</button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
