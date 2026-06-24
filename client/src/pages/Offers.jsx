import { Link } from 'react-router-dom'

const offers = [
  { emoji: '🏷️', title: 'Flat 12% off on bus tickets', desc: 'Use code BUS12 · Max discount ₹120 · T&C apply' },
  { emoji: '💰', title: 'Get ₹150 cashback', desc: 'On first booking via redBus app. Use code FIRST150' },
  { emoji: '⭐', title: 'Rewards on every trip', desc: 'Earn redCoins with every booking. Redeem instantly on next trip' },
  { emoji: '🎉', title: 'Weekend Special: 15% OFF', desc: 'Book weekend trips and save big. Code WEEKEND15' },
  { emoji: '👩', title: 'Women travellers offer', desc: 'Get ₹75 off on bookings. Use code WOMEN75' },
  { emoji: '🎓', title: 'Student Discount', desc: 'Verified students get 10% off up to ₹100. Code STUDENT10' },
  { emoji: '👴', title: 'Senior Citizen Savings', desc: 'Extra 5% off for senior citizens. Apply at checkout' },
  { emoji: '🚌', title: 'Primo Bus Special', desc: 'Premium bus experience at no extra cost. Limited period' },
]

export default function Offers() {
  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 40, paddingBottom: 40, maxWidth: 720 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', marginBottom: 20, textDecoration: 'none' }}>← Back to Home</Link>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: '#1d1d1d', marginBottom: 8 }}>Offers & Deals</h1>
        <p style={{ fontSize: 14, color: '#6f6f6f', marginBottom: 24 }}>Exclusive discounts and cashback offers for your bus travel</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 14 }}>
          {offers.map((o, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e5e5', display: 'flex', gap: 12, alignItems: 'flex-start', transition: 'transform .18s cubic-bezier(.16,1,.3,1), box-shadow .18s cubic-bezier(.16,1,.3,1)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,.08)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ fontSize: 28, flexShrink: 0 }}>{o.emoji}</div>
              <div>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1d1d1d', marginBottom: 4 }}>{o.title}</h3>
                <p style={{ fontSize: 12, color: '#6f6f6f' }}>{o.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
