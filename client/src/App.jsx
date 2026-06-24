import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import TrainSearchResults from './pages/TrainSearchResults'
import SeatSelection from './pages/SeatSelection'
import TrainSeatSelection from './pages/TrainSeatSelection'
import Checkout from './pages/Checkout'
import BookingConfirmation from './pages/BookingConfirmation'
import MyBookings from './pages/MyBookings'
import Login from './pages/Login'
import Signup from './pages/Signup'
import About from './pages/About'
import Contact from './pages/Contact'
import Offers from './pages/Offers'
import Faq from './pages/Faq'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import useAuthStore from './store/authStore'

export default function App() {
  const fetchUser = useAuthStore((s) => s.fetchUser)

  useEffect(() => {
    if (localStorage.getItem('token')) fetchUser()
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/trains/search" element={<TrainSearchResults />} />
            <Route path="/bus/:id/seats" element={<SeatSelection />} />
            <Route path="/train/:id/berths" element={<TrainSeatSelection />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/booking/:bookingId" element={<BookingConfirmation />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
          </Routes>
      </main>
      <Footer />
    </div>
  )
}
