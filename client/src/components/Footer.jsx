import { Link } from 'react-router-dom'

const linkMap = {
  'About Us': '/about',
  'Contact Us': '/contact',
  'Offers': '/offers',
  'FAQ': '/faq',
  'T&C': '/terms',
  'Privacy policy': '/privacy',
  'User agreement': '/terms',
}

const columns = [
  {
    title: 'About redBus',
    links: ['About Us', 'Investor Relations', 'Contact Us', 'Mobile version', 'redBus on mobile', 'Sitemap', 'Offers', 'Careers', 'Values'],
  },
  {
    title: 'Info',
    links: ['T&C', 'Privacy policy', 'FAQ', 'Blog', 'Bus operator registration', 'Agent registration', 'Insurance partner', 'User agreement', 'Primo Bus', 'Bus Timetable'],
  },
  {
    title: 'Global Sites',
    links: ['India', 'Singapore', 'Malaysia', 'Indonesia', 'Peru', 'Colombia', 'Cambodia', 'Vietnam'],
  },
  {
    title: 'Our Partners',
    links: ['Goibibo Bus', 'Goibibo Hotels', 'Makemytrip Hotels'],
  },
]

const socials = [
  { label: 'f', url: 'https://facebook.com', aria: 'Facebook' },
  { label: 'in', url: 'https://linkedin.com', aria: 'LinkedIn' },
  { label: 'x', url: 'https://twitter.com', aria: 'X (Twitter)' },
  { label: 'ig', url: 'https://instagram.com', aria: 'Instagram' },
]

export default function Footer() {
  const renderLink = (label) => {
    const to = linkMap[label]
    if (to) {
      return (
        <Link key={label} to={to} className="link-btn" style={{ height: 40, fontSize: 13, padding: '0 16px', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          {label}
        </Link>
      )
    }
    return (
      <span key={label} className="link-btn" style={{ height: 40, fontSize: 13, padding: '0 16px', opacity: 0.6, cursor: 'default', display: 'flex', alignItems: 'center' }}>
        {label}
      </span>
    )
  }

  return (
    <footer className="footer-rb">
      <div className="footer-content">
        {columns.map((col, i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            <h6 style={{
              fontWeight: 700, fontSize: '1rem', lineHeight: '1.5rem',
              letterSpacing: '-0.18px', padding: '8px 16px', margin: 0, color: '#1d1d1d'
            }}>{col.title}</h6>
            {col.links.map(link => renderLink(link))}
          </div>
        ))}
      </div>

      <div style={{
        display: 'flex', flexDirection: 'column',
        maxWidth: 1280, margin: '0 auto',
        borderTop: '1px solid rgba(0,17,102,0.1)',
        padding: '24px 16px 32px', gap: 24
      }}>
        <div style={{ display: 'flex', gap: 24, listStyle: 'none', padding: 0, margin: 0 }}>
          {socials.map((s, i) => (
            <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.aria}
              style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'rgba(0,0,0,.08)', color: '#6f6f6f',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 13, fontWeight: 600, cursor: 'pointer', textDecoration: 'none',
                filter: 'grayscale(1)',
                transition: 'transform .18s cubic-bezier(.16,1,.3,1), background .15s ease, filter .15s ease'
              }}
              onMouseEnter={e => { e.target.style.filter = 'grayscale(0)'; e.target.style.background = '#d84e55'; e.target.style.color = '#fff'; e.target.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.target.style.filter = 'grayscale(1)'; e.target.style.background = 'rgba(0,0,0,.08)'; e.target.style.color = '#6f6f6f'; e.target.style.transform = 'none' }}
            >{s.label}</a>
          ))}
        </div>

        <div style={{
          display: 'flex', flexDirection: 'column', gap: 8,
          color: 'rgba(29,29,29,0.64)', fontSize: 14, lineHeight: '20px'
        }}>
          <span>redBus is the world's largest online bus ticket booking service trusted by over 25 million happy customers globally. redBus offers bus ticket booking through its website, iOS and Android mobile apps for all major routes in India.</span>
          <span style={{ marginTop: 8 }}>&copy; 2024 Redbus India Pvt Ltd. All rights reserved</span>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-rb .footer-content { flex-direction: row !important; flex-wrap: wrap; }
          .footer-rb .footer-content > div { flex: 1 1 200px; }
          .footer-rb .aboutUsContainer { flex-direction: row; align-items: center; }
        }
        @media (min-width: 1024px) {
          .footer-rb .footer-content { flex-direction: row !important; }
          .footer-rb .footer-content > div { flex: 1; }
        }
      `}</style>
    </footer>
  )
}
