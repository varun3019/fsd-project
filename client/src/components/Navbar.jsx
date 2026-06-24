import { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuthStore from '../store/authStore'

const LogoSvg = ({ src }) => (
  <img src={src} alt="logo" style={{ height: 40, width: 'auto' }} />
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
              {activeTab === 'bus' ? <LogoSvg src="/logobus.png" /> : <LogoSvg src="/logotrain.png" />}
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
