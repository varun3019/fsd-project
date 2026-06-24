import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { HiArrowLeft } from 'react-icons/hi'
import useBookingStore from '../store/bookingStore'
import api from '../utils/api'

const classLabels = {
  '1A': 'First AC', '2A': 'Second AC', '3A': 'Third AC',
  'SL': 'Sleeper', '2S': 'Second Sitting', 'CC': 'Chair Car', 'EC': 'Executive Chair Car'
}

const posLabels = {
  lower: 'Lower', middle: 'Middle', upper: 'Upper', 'side-lower': 'Side Lower', 'side-upper': 'Side Upper'
}

export default function TrainSeatSelection() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { selectedTrain, setSelectedTrain, selectedSeats, setSelectedSeats, setPassengers } = useBookingStore()
  const [berths, setBerths] = useState([])
  const [trainMeta, setTrainMeta] = useState({})
  const [selectedClass, setSelectedClass] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const [trainRes, berthsRes] = await Promise.all([
          api.get(`/trains/${id}`),
          api.get(`/trains/${id}/berths`)
        ])
        setSelectedTrain(trainRes.data.train)
        setBerths(berthsRes.data.berths)
        setTrainMeta({ name: berthsRes.data.trainName, number: berthsRes.data.trainNumber, classes: berthsRes.data.classes })
        if (berthsRes.data.classes?.length > 0) {
          setSelectedClass(berthsRes.data.classes[0].code)
        }
      } catch { toast.error('Failed to load train details') }
      finally { setLoading(false) }
    })()
  }, [id])

  const classBerths = berths.filter(b => b.class === selectedClass)
  const coaches = [...new Set(classBerths.map(b => b.coach))].sort()

  const toggleBerth = (berth) => {
    if (berth.status === 'booked') return
    setSelectedSeats(selectedSeats.find(s => s.number === berth.number)
      ? selectedSeats.filter(s => s.number !== berth.number)
      : [...selectedSeats, berth])
  }

  const totalAmt = selectedSeats.reduce((s, x) => s + x.price, 0)
  const clsConfig = trainMeta.classes?.find(c => c.code === selectedClass)

  const proceed = () => {
    if (selectedSeats.length === 0) { toast.error('Select at least one berth'); return }
    setPassengers(selectedSeats.map(s => ({ seatNumber: s.number, name: '', age: '', gender: 'Male' })))
    navigate('/checkout')
  }

  const renderBerth = (berth) => {
    const sel = selectedSeats.find(s => s.number === berth.number)
    const isBooked = berth.status === 'booked'
    return (
      <button key={berth.number} onClick={() => toggleBerth(berth)} disabled={isBooked}
        title={`Berth ${berth.number} - ${posLabels[berth.position] || berth.position} - ₹${berth.price}`}
        style={{
          width: 40, height: 48, borderRadius: 4, fontSize: 9, fontWeight: 700, fontFamily: 'Inter, sans-serif',
          border: isBooked ? '1px solid #e0e0e0'
            : sel ? '2px solid #d84e55'
            : '2px solid #d0d0d0',
          background: isBooked ? '#e8e8e8'
            : sel ? '#d84e55'
            : berth.position === 'upper' ? '#fef3e2'
            : berth.position === 'middle' ? '#e8f5e9'
            : berth.position === 'lower' ? '#e3f2fd'
            : '#f5f5f5',
          color: isBooked ? '#bbb'
            : sel ? '#fff'
            : '#1d1d1d',
          cursor: isBooked ? 'not-allowed' : 'pointer',
          transition: 'transform .15s cubic-bezier(.16,1,.3,1), background-color .15s ease',
          willChange: 'transform', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          boxShadow: isBooked ? 'none' : '0 1px 3px rgba(0,0,0,.08)',
          writingMode: 'vertical-lr', textOrientation: 'mixed',
          padding: '2px',
        }}
        onMouseEnter={e => { if (!isBooked && !sel) { e.target.style.borderColor = '#d84e55'; e.target.style.transform = 'translateY(-2px)' } }}
        onMouseLeave={e => { if (!isBooked && !sel) { e.target.style.borderColor = '#d0d0d0'; e.target.style.transform = 'none' } }}
        onMouseDown={e => { if (!isBooked) e.target.style.transform = 'scale(.92)' }}
        onMouseUp={e => { if (!isBooked) e.target.style.transform = 'none' }}
      >
        <span>{berth.number.split('-')[1]}</span>
        <span style={{ fontSize: 7, opacity: 0.7 }}>{posLabels[berth.position]?.slice(0, 3) || berth.position.slice(0, 3)}</span>
      </button>
    )
  }

  const renderCoach = (coach) => {
    const coachBerths = classBerths.filter(b => b.coach === coach).sort((a, b) => {
      const na = parseInt(a.number.split('-')[1], 10)
      const nb = parseInt(b.number.split('-')[1], 10)
      return na - nb
    })

    const cols = selectedClass === '1A' ? 2 : selectedClass === 'EC' ? 3 : 4
    const rows = []
    for (let i = 0; i < coachBerths.length; i += cols) {
      rows.push(coachBerths.slice(i, i + cols))
    }

    return (
      <div key={coach} style={{ marginBottom: 16 }}>
        <h4 style={{ fontSize: 12, color: '#d84e55', fontWeight: 700, marginBottom: 8 }}>Coach {coach}</h4>
        <div style={{
          background: '#fff', border: '2px solid #ccc', borderRadius: 12, padding: '12px 16px',
          position: 'relative', maxWidth: 320,
        }}>
          <div style={{
            position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)',
            background: '#d84e55', color: '#fff', fontSize: 9, fontWeight: 700,
            padding: '2px 12px', borderRadius: '0 0 6px 6px', textTransform: 'uppercase',
            letterSpacing: '1px'
          }}>Front</div>
          {rows.map((row, ri) => (
            <div key={ri} style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: 8 }}>
              {row.map(b => renderBerth(b))}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (loading) return (
    <div className="content-wrap" style={{ paddingTop: 24 }}>
      <div className="skeleton" style={{ height: 28, width: 200, borderRadius: 4, marginBottom: 16 }} />
      <div className="skeleton" style={{ height: 300, borderRadius: 8 }} />
    </div>
  )

  return (
    <div style={{ background: '#f7f7f7', minHeight: '60vh' }}>
      <div className="content-wrap" style={{ paddingTop: 24, paddingBottom: 40 }}>
        <button onClick={() => navigate(-1)}
          style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6f6f6f', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 16, padding: 0, fontFamily: 'Inter, sans-serif', transition: 'color .15s ease' }}
          onMouseEnter={e => e.target.style.color = '#d84e55'}
          onMouseLeave={e => e.target.style.color = '#6f6f6f'}
        ><HiArrowLeft /> Back to results</button>

        {selectedTrain && (
          <div style={{ background: '#fff', borderRadius: 8, padding: 16, border: '1px solid #e5e5e5', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1d1d1d' }}>{selectedTrain.name}</h2>
                <p style={{ fontSize: 12, color: '#6f6f6f' }}>{selectedTrain.trainNumber} · {selectedTrain.operator}</p>
              </div>
              <div style={{ display: 'flex', gap: 24, fontSize: 13 }}>
                <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 700, color: '#1d1d1d' }}>{selectedTrain.departure.time}</div><div style={{ color: '#6f6f6f' }}>{selectedTrain.departure.city}</div></div>
                <div style={{ color: '#ccc', display: 'flex', alignItems: 'center' }}>→</div>
                <div style={{ textAlign: 'center' }}><div style={{ fontWeight: 700, color: '#1d1d1d' }}>{selectedTrain.arrival.time}</div><div style={{ color: '#6f6f6f' }}>{selectedTrain.arrival.city}</div></div>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16, alignItems: 'start' }}>
          <div style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e5e5e5' }}>
            {/* Class selector */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#1d1d1d' }}>Select Class & Berths</span>
                <span style={{ fontSize: 11, color: '#6f6f6f', marginLeft: 'auto' }}>{selectedSeats.length} selected</span>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {trainMeta.classes?.map(c => (
                  <button key={c.code} onClick={() => { setSelectedClass(c.code); setSelectedSeats([]) }}
                    style={{
                      padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                      border: selectedClass === c.code ? '2px solid #d84e55' : '1px solid #e5e5e5',
                      background: selectedClass === c.code ? '#fde9ea' : '#fff',
                      color: selectedClass === c.code ? '#d84e55' : '#555',
                      cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                      transition: 'all .15s ease',
                    }}
                  >{c.code} · ₹{c.fare}</button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 16, marginBottom: 16, fontSize: 12, color: '#6f6f6f', justifyContent: 'center', flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#e3f2fd', border: '2px solid #d0d0d0', display: 'inline-block' }} /> Lower</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#e8f5e9', border: '2px solid #d0d0d0', display: 'inline-block' }} /> Middle</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#fef3e2', border: '2px solid #d0d0d0', display: 'inline-block' }} /> Upper</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#d84e55', display: 'inline-block' }} /> Selected</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 16, height: 16, borderRadius: 3, background: '#e8e8e8', border: '1px solid #e0e0e0', display: 'inline-block' }} /> Booked</span>
            </div>

            {selectedClass && (
              <div>
                {clsConfig && (
                  <p style={{ fontSize: 12, color: '#6f6f6f', marginBottom: 12 }}>
                    {classLabels[selectedClass] || selectedClass} · ₹{clsConfig.fare} per berth · {classBerths.filter(b => b.status === 'available').length} available
                  </p>
                )}
                {coaches.map(coach => renderCoach(coach))}
              </div>
            )}
          </div>

          <div style={{ background: '#fff', borderRadius: 8, padding: 20, border: '1px solid #e5e5e5', position: 'sticky', top: 90 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#1d1d1d', marginBottom: 12 }}>Booking Summary</h3>
            {selectedSeats.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '24px 0', color: '#ccc' }}><div style={{ fontSize: 32, marginBottom: 8 }}>🛏️</div><p style={{ fontSize: 12 }}>No berths selected</p></div>
            ) : (
              <div style={{ marginBottom: 16 }}>
                {selectedSeats.map(s => (
                  <div key={s.number} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13, borderBottom: '1px solid #f7f7f7' }}>
                    <span style={{ color: '#555' }}>{s.number}</span><span style={{ fontWeight: 600, color: '#1d1d1d' }}>₹{s.price}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, marginTop: 6, borderTop: '1px solid #e5e5e5' }}>
                  <span style={{ fontWeight: 700, color: '#1d1d1d' }}>Total</span><span style={{ fontSize: 18, fontWeight: 700, color: '#1d1d1d' }}>₹{totalAmt}</span>
                </div>
              </div>
            )}
            <button className="rb-btn-sm" style={{ width: '100%', padding: '12px 0', fontSize: 14, opacity: selectedSeats.length === 0 ? 0.5 : 1 }} disabled={selectedSeats.length === 0} onClick={proceed}>Continue</button>
            <p style={{ fontSize: 11, color: '#bbb', textAlign: 'center', marginTop: 8 }}>IRCTC cancellation policy applies</p>
          </div>
        </div>
      </div>
    </div>
  )
}
