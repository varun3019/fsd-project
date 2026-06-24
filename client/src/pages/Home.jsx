import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { HiSwitchHorizontal } from 'react-icons/hi'

const popularRoutes = [
  'Delhi→Manali', 'Delhi→Rishikesh', 'Delhi→Shimla', 'Delhi→Nainital',
  'Bangalore→Goa', 'Bangalore→Hyderabad', 'Bangalore→Tirupathi', 'Bangalore→Chennai',
  'Hyderabad→Bangalore', 'Hyderabad→Goa', 'Hyderabad→Vijayawada', 'Hyderabad→Tirupathi',
  'Pune→Goa', 'Pune→Mumbai', 'Pune→Nagpur', 'Pune→Kolhapur',
  'Mumbai→Goa', 'Mumbai→Pune', 'Mumbai→Shirdi', 'Mumbai→Mahabaleshwar',
]

const popularTrainRoutes = [
  'Delhi→Lucknow', 'Delhi→Kolkata', 'Delhi→Jaipur', 'Delhi→Chandigarh',
  'Delhi→Varanasi', 'Mumbai→Pune', 'Mumbai→Ahmedabad', 'Mumbai→Goa',
  'Bangalore→Chennai', 'Bangalore→Delhi', 'Chennai→Delhi', 'Chennai→Bangalore',
  'Hyderabad→Bangalore', 'Hyderabad→Delhi',
]

const popularCities = [
  'Hyderabad', 'Bangalore', 'Chennai', 'Pune', 'Delhi',
  'Mumbai', 'Kolkata', 'Ernakulam', 'Ahmedabad', 'Jaipur',
  'Lucknow', 'Bhopal', 'Goa', 'Ayodhya', 'Varanasi', 'Indore',
]

const popularStations = [
  'New Delhi', 'Mumbai Central', 'KSR Bangalore', 'Chennai Central',
  'Howrah', 'Hyderabad Deccan', 'Pune Junction', 'Lucknow Charbagh',
  'Ahmedabad Junction', 'Jaipur Junction', 'Chandigarh', 'Varanasi Junction',
]

const popularOperators = [
  'SRS Travels', 'VRL Travels', 'KPN Travels', 'Orange Tours',
  'Neeta Travels', 'National Travels', 'Parveen Travels', 'Rahul Travels',
  'Zingbus', 'Intrcity Smartbus', 'Dolphin Travels', 'Greenline Travels',
]

function AccordionSection({ title, items, defaultOpen = true, onItemClick }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="acc-item">
      <div className="acc-header" onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          style={{ transition: 'transform 0.3s ease', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}
        ><path d="m6 9 6 6 6-6"/></svg>
      </div>
      <div className={`acc-content ${open ? 'expanded' : 'collapsed'}`}>
        <ul className="acc-links-list">
          {items.map((item, i) => (
            <li key={i}>
              <span className="link-btn" onClick={() => onItemClick?.(item)} style={{ cursor: 'pointer' }}>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const offers = [
  { emoji: '🏷️', title: 'Flat 12% off on bus tickets', desc: 'Use code BUS12 · T&C apply' },
  { emoji: '💰', title: 'Get ₹150 cashback', desc: 'On first booking via app' },
  { emoji: '⭐', title: 'Rewards on every trip', desc: 'Earn redCoins, redeem instantly' },
]

export default function Home() {
  const navigate = useNavigate()
  const [sp] = useSearchParams()
  const tab = sp.get('tab') || 'bus'
  const [from, setFrom] = useState('Bangalore')
  const [to, setTo] = useState('Chennai')
  const today = new Date()
  const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1)
  const [selectedDate, setSelectedDate] = useState(today.toISOString().split('T')[0])

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', weekday: 'short' })
  const dateObj = new Date(selectedDate)

  const handleSearch = (e) => {
    e.preventDefault()
    if (!from || !to) return
    if (tab === 'train') {
      navigate(`/trains/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${selectedDate}`)
    } else {
      navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${selectedDate}`)
    }
  }

  const handleRouteClick = (route) => {
    const [fromCity, toCity] = route.split('→')
    setFrom(fromCity)
    setTo(toCity)
    if (tab === 'train') {
      navigate(`/trains/search?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(toCity)}&date=${selectedDate}`)
    } else {
      navigate(`/search?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(toCity)}&date=${selectedDate}`)
    }
  }

  const handleCityClick = (city) => {
    setFrom(city)
    setTo('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOperatorClick = (operator) => {
    setFrom(operator)
    setTo('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isTrain = tab === 'train'

  return (
    <div>
      {/* HERO — banner image + gradient overlay */}
      <div style={{
        background: 'linear-gradient(180deg, #fff 0%, #f7f7f7 100%)',
        position: 'relative', minHeight: 380, overflow: 'hidden'
      }}>
        {/* Banner image */}
        <div style={{
          position: 'absolute', inset: 0,
          background: isTrain
            ? 'url(https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200) no-repeat center center / cover'
            : 'url(https://s3.rdbuz.com/Images/responsiveweb/HomeBanner.webp) no-repeat center center / cover',
          opacity: 0.15
        }} />
        {/* Gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, rgba(216,78,85,0.92) 0%, rgba(216,78,85,0.7) 50%, rgba(216,78,85,0.4) 100%)'
        }} />

        <div className="content-wrap" style={{ position: 'relative', zIndex: 2, paddingTop: 40, paddingBottom: 60 }}>
          <h1 style={{
            color: '#fff', fontSize: 20, fontWeight: 400, marginBottom: 24,
            opacity: 0, animation: 'riseIn 0.45s cubic-bezier(.16,1,.3,1) both',
            lineHeight: 1.4, textShadow: '0 1px 4px rgba(0,0,0,.15)'
          }}>
            {isTrain ? "India's Leading Online Train Ticket Booking Platform" : "India's No. 1 Online Bus Ticket Booking Site"}
          </h1>

          {/* SEARCH CARD */}
          <form onSubmit={handleSearch} className="fade-up" style={{
            background: '#fff', borderRadius: '12px', boxShadow: '0 6px 30px rgba(0,0,0,.16)',
            padding: '20px 24px', display: 'flex', gap: 0, alignItems: 'flex-end',
            animationDelay: '60ms', flexWrap: 'wrap',
          }}>
            {/* From */}
            <div style={{ flex: '1 1 200px', padding: '0 12px', position: 'relative' }}>
              <label style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em', marginBottom: 4, display: 'block' }}>From</label>
              <input type="text" value={from} onChange={e => setFrom(e.target.value)}
                placeholder={isTrain ? "Search Station" : "Search Boarding Point"}
                style={{ border: 'none', fontSize: 18, fontWeight: 700, color: '#1d1d1d', padding: '4px 0', outline: 'none', width: '100%', background: 'transparent', fontFamily: 'Inter, sans-serif' }}
              />
              <button type="button" aria-label="Swap source and destination"
                onClick={() => { const t = from; setFrom(to); setTo(t) }}
                style={{
                  position: 'absolute', right: -10, top: 30, zIndex: 3,
                  width: 32, height: 32, background: '#fff', border: '1px solid #e0e0e0',
                  borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,.1)', color: '#d84e55', fontSize: 13,
                  transition: 'transform 0.35s cubic-bezier(.34,1.56,.64,1)', willChange: 'transform'
                }}
                onMouseDown={e => { e.currentTarget.style.transform = 'rotate(180deg) scale(.88)'; e.currentTarget.style.transitionDuration = '.35s' }}
                onMouseUp={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.transitionDuration = '.35s' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none' }}
              ><HiSwitchHorizontal style={{ pointerEvents: 'none' }} /></button>
            </div>

            <div style={{ width: 1, height: 40, background: '#e0e0e0', alignSelf: 'center', flexShrink: 0 }} />

            {/* To */}
            <div style={{ flex: '1 1 200px', padding: '0 12px' }}>
              <label style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em', marginBottom: 4, display: 'block' }}>To</label>
              <input type="text" value={to} onChange={e => setTo(e.target.value)}
                placeholder={isTrain ? "Search Station" : "Search Dropping Point"}
                style={{ border: 'none', fontSize: 18, fontWeight: 700, color: '#1d1d1d', padding: '4px 0', outline: 'none', width: '100%', background: 'transparent', fontFamily: 'Inter, sans-serif' }}
              />
            </div>

            <div style={{ width: 1, height: 40, background: '#e0e0e0', alignSelf: 'center', flexShrink: 0 }} />

            {/* Date */}
            <div style={{ flex: '1 1 180px', padding: '0 12px', position: 'relative' }}>
              <label style={{ fontSize: 11, color: '#6f6f6f', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.03em', marginBottom: 4, display: 'block' }}>Date of Journey</label>
              <input type="text" value={formatDate(selectedDate)} readOnly
                style={{ border: 'none', fontSize: 18, fontWeight: 700, color: '#1d1d1d', padding: '4px 0', outline: 'none', width: '100%', background: 'transparent', fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}
                onClick={() => document.getElementById('date-picker')?.showPicker?.() || document.getElementById('date-picker')?.click()}
              />
              <input id="date-picker" type="date" value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
                style={{ position: 'absolute', width: 0, height: 0, opacity: 0, pointerEvents: 'none' }}
                min={today.toISOString().split('T')[0]}
              />
              <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
                <span style={{ fontSize: 11, color: '#d84e55', fontWeight: 600, cursor: 'pointer', transition: 'color .15s' }}
                  onMouseEnter={e => e.target.style.color = '#c43d44'}
                  onMouseLeave={e => e.target.style.color = '#d84e55'}
                  onClick={() => setSelectedDate(today.toISOString().split('T')[0])}
                >Today</span>
                <span style={{ fontSize: 11, color: '#d84e55', fontWeight: 600, cursor: 'pointer', transition: 'color .15s' }}
                  onMouseEnter={e => e.target.style.color = '#c43d44'}
                  onMouseLeave={e => e.target.style.color = '#d84e55'}
                  onClick={() => setSelectedDate(tomorrow.toISOString().split('T')[0])}
                >Tomorrow</span>
              </div>
            </div>

            {/* Search button */}
            <button type="submit" className="rb-btn" style={{ height: 48, minWidth: 140, marginLeft: 12 }}>
              {isTrain ? 'Search trains' : 'Search buses'}
            </button>
          </form>

          {/* OFFERS STRIP */}
          <div style={{ marginTop: 24 }}>
            <h3 style={{ color: '#fff', fontSize: 16, fontWeight: 700, marginBottom: 12, textShadow: '0 1px 3px rgba(0,0,0,.1)' }}>Offers for you</h3>
            <div style={{ display: 'flex', gap: 14, overflowX: 'auto', paddingBottom: 4 }}>
              {offers.map((o, i) => (
                <div key={i} className="fade-up" style={{
                  flex: '0 0 280px', background: 'rgba(255,255,255,.95)', borderRadius: 12,
                  padding: 14, display: 'flex', gap: 10, alignItems: 'center',
                  animationDelay: `${(i+2)*60}ms`,
                  backdropFilter: 'blur(8px)',
                  transition: 'transform 0.18s cubic-bezier(.16,1,.3,1), box-shadow 0.18s cubic-bezier(.16,1,.3,1)',
                  cursor: 'pointer', willChange: 'transform'
                }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,.12)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
                  onMouseDown={e => e.currentTarget.style.transform = 'scale(.97)'}
                  onMouseUp={e => e.currentTarget.style.transform = 'none'}
                >
                  <div style={{ fontSize: 26, flexShrink: 0 }}>{o.emoji}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#1d1d1d', marginBottom: 2 }}>{o.title}</div>
                    <div style={{ fontSize: 11, color: '#6f6f6f' }}>{o.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ACCORDION SECTIONS */}
      <div style={{ background: '#fff', padding: '16px 0' }}>
        {isTrain ? (
          <>
            <AccordionSection title="Popular Train Routes" items={popularTrainRoutes} onItemClick={handleRouteClick} />
            <AccordionSection title="Popular Railway Stations" items={popularStations} defaultOpen={false} onItemClick={handleCityClick} />
          </>
        ) : (
          <>
            <AccordionSection title="Popular Bus Routes" items={popularRoutes} onItemClick={handleRouteClick} />
            <AccordionSection title="Popular Cities" items={popularCities} defaultOpen={false} onItemClick={handleCityClick} />
            <AccordionSection title="Popular Bus Operators" items={popularOperators} defaultOpen={false} onItemClick={handleOperatorClick} />
          </>
        )}
      </div>

      {/* SEO CONTENT */}
      <div className="content-wrap" style={{ paddingTop: 32, paddingBottom: 16 }}>
        <article>
          <h2 className="section-title">{isTrain ? 'redBus: India\'s Leading Online Train Ticket Booking Platform' : 'redBus: India\'s Leading Online Bus Booking and Train Ticket Booking Platform'}</h2>
          <div className="section-content" style={{ textAlign: 'justify', marginTop: 4 }}>
            {isTrain ? (
              <>
                <p style={{ marginBottom: 12 }}>redBus is India's leading train ticket booking platform for over 18 years and 56+ million satisfied users. Book IRCTC train tickets online with ease. Check train schedules, availability, fares, and PNR status.</p>
                <p>With thousands of trains across India including Shatabdi, Rajdhani, Duronto, Vande Bharat, and more, you can easily find trains to your destination at the best prices.</p>
              </>
            ) : (
              <>
                <p style={{ marginBottom: 12 }}>redBus is India's leading bus and train ticket booking platform for over 18 years and 56+ million satisfied users. It offers a seamless online ticket booking experience for millions of people.</p>
                <p>With 5200+ bus operators and 730000+ routes on redBus, you can easily find buses to your destination. You can check the best price with exclusive discounts and offers when booking train or bus tickets.</p>
              </>
            )}
          </div>

          <h2 className="section-title" style={{ marginTop: 24 }}>{isTrain ? 'Why Choose redBus for Train Booking?' : 'Why Choose redBus for Bus Booking?'}</h2>
          <div className="section-content" style={{ textAlign: 'justify' }}>
            <p>Below are some reasons to choose redBus for booking{isTrain ? ' train' : ' bus'} tickets.</p>
            <ul style={{ paddingLeft: 20, marginTop: 8, listStyle: 'disc' }}>
              <li style={{ marginBottom: 6 }}><strong>Free Cancellation</strong> — Cancel{isTrain ? ' train' : ' bus'} tickets without paying cancellation charges.</li>
              {!isTrain && <li style={{ marginBottom: 6 }}><strong>Flexi Ticket</strong> — Select a Flexi ticket to modify your travel date at least 8 hours before departure.</li>}
              <li style={{ marginBottom: 6 }}><strong>Earn Rewards</strong> — Refer your friend and get INR 100 in your redBus wallet after they complete their first trip.</li>
              <li style={{ marginBottom: 6 }}><strong>24/7 Customer Support</strong> — Receive 24/7 customer service for any assistance related to bookings.</li>
              <li style={{ marginBottom: 6 }}><strong>Instant Refund</strong> — Get an instant refund for cancellation or booking-related issues.</li>
              {!isTrain && <li style={{ marginBottom: 6 }}><strong>Live Bus Tracking</strong> — Track your bus in real-time and plan your journey more efficiently.</li>}
            </ul>
          </div>
        </article>
      </div>

      {/* APP DOWNLOAD */}
      <div className="content-wrap" style={{ padding: '24px 16px 40px' }}>
        <div className="fade-up" style={{
          background: '#fff', borderRadius: 16, border: '1px solid #e5e5e5',
          padding: '32px 40px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 700, color: '#1d1d1d', marginBottom: 6 }}>Get the redBus App</h2>
            <p style={{ fontSize: 14, color: '#6f6f6f', marginBottom: 16, maxWidth: 400, lineHeight: 1.5 }}>
              Book bus tickets, track your bus live, and manage bookings on the go. Download the app for exclusive app-only offers.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              <div style={{
                background: '#1d1d1d', color: '#fff', fontSize: 12, padding: '8px 20px', borderRadius: 4, fontWeight: 600,
                cursor: 'pointer', transition: 'transform .18s cubic-bezier(.16,1,.3,1)'
              }}
                onMouseEnter={e => e.target.style.transform = 'translateY(-1px)'}
                onMouseLeave={e => e.target.style.transform = 'none'}
                onMouseDown={e => e.target.style.transform = 'scale(.97)'}
                onMouseUp={e => e.target.style.transform = 'none'}
              >▶ Google Play</div>
              <div style={{
                background: '#1d1d1d', color: '#fff', fontSize: 12, padding: '8px 20px', borderRadius: 4, fontWeight: 600,
                cursor: 'pointer', transition: 'transform .18s cubic-bezier(.16,1,.3,1)'
              }}
                onMouseEnter={e => e.target.style.transform = 'translateY(-1px)'}
                onMouseLeave={e => e.target.style.transform = 'none'}
                onMouseDown={e => e.target.style.transform = 'scale(.97)'}
                onMouseUp={e => e.target.style.transform = 'none'}
              >🍎 App Store</div>
            </div>
          </div>
          <div style={{
            width: 110, height: 110, background: '#f7f7f7',
            border: '1px solid #e5e5e5', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, color: '#6f6f6f', textAlign: 'center'
          }}>
            QR CODE
          </div>
        </div>
      </div>
    </div>
  )
}
