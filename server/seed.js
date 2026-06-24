import Bus from "./models/Bus.js";
import Train from "./models/Train.js";

const d0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const d1 = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(0, 0, 0, 0); return d; };
const tomorrow = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(0, 0, 0, 0); return d; };

const sched = (t1, t2) => ({ departure: { date: d0(), time: t1 }, arrival: { date: t1 > t2 ? d1() : d0(), time: t2 } });
const rte = (dc, ac, da, aa) => ({ depCity: dc, arrCity: ac, depAddr: da, arrAddr: aa });

const BUSES = [
  // ── Bangalore → Chennai (6h 30m) ──
  { ...rte("Bangalore", "Chennai", "Madiwala, Hosur Road", "Koyambedu"), ...sched("21:30", "04:00"), name: "KPN Travels", operator: "KPN Travels", busType: "AC Sleeper (2+1)", duration: "6h 30m", totalSeats: 40, fare: 899, rating: 4.4, totalReviews: 12450, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "Emergency Exit", "Live Tracking"], cancellationPolicy: "Free cancellation up to 6 hours before departure. 75% refund after." },
  { ...rte("Bangalore", "Chennai", "Electronic City, Hosur Road", "Koyambedu"), ...sched("06:00", "12:30"), name: "Orange Tours", operator: "Orange Tours", busType: "AC Seater (2+1)", duration: "6h 30m", totalSeats: 50, fare: 649, rating: 4.2, totalReviews: 8760, amenities: ["Charging Point", "Reading Light", "WiFi", "Water Bottle", "Reclining Seats"], cancellationPolicy: "Free cancellation up to 12 hours before departure." },
  { ...rte("Bangalore", "Chennai", "Shivajinagar Bus Stand", "Tambaram"), ...sched("07:30", "14:00"), name: "SRM Travels", operator: "SRM Travels", busType: "AC Semi-Sleeper", duration: "6h 30m", totalSeats: 40, fare: 549, rating: 4.0, totalReviews: 5430, amenities: ["Charging Point", "Reading Light", "Water Bottle", "Emergency Exit"], cancellationPolicy: "Free cancellation up to 24 hours before departure." },
  { ...rte("Bangalore", "Chennai", "Majestic Bus Stand", "Koyambedu"), ...sched("08:00", "14:30"), name: "CityLink Express", operator: "CityLink Express", busType: "Non-AC Seater (2+2)", duration: "6h 30m", totalSeats: 50, fare: 399, rating: 3.8, totalReviews: 3200, amenities: ["Water Bottle", "Emergency Exit"], cancellationPolicy: "No cancellation after boarding. Free before 24 hours." },

  // ── Bangalore → Hyderabad (9h) ──
  { ...rte("Bangalore", "Hyderabad", "Majestic Bus Stand", "MGBS"), ...sched("21:00", "06:00"), name: "KPN Travels", operator: "KPN Travels", busType: "AC Sleeper (2+1)", duration: "9h 00m", totalSeats: 40, fare: 1099, rating: 4.5, totalReviews: 15200, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "Emergency Exit", "Live Tracking", "WiFi", "Snacks"], cancellationPolicy: "Free cancellation up to 6 hours before departure. 75% refund after." },
  { ...rte("Bangalore", "Hyderabad", "Madiwala, Hosur Road", "MGBS"), ...sched("20:30", "05:30"), name: "Rajdhani Express", operator: "Rajdhani Express", busType: "Volvo Multi-Axle AC Sleeper (1+2)", duration: "9h 00m", totalSeats: 30, fare: 1799, rating: 4.8, totalReviews: 9800, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking", "LED TV", "Audio Jack", "Personal AC Vent", "Deep Sleeper"], cancellationPolicy: "Free cancellation up to 4 hours before departure. Full refund." },
  { ...rte("Bangalore", "Hyderabad", "Shivajinagar Bus Stop", "JBS"), ...sched("22:00", "07:00"), name: "Orange Tours", operator: "Orange Tours", busType: "AC Seater (2+1)", duration: "9h 00m", totalSeats: 50, fare: 849, rating: 4.3, totalReviews: 11050, amenities: ["Charging Point", "Reading Light", "WiFi", "Water Bottle", "Reclining Seats"], cancellationPolicy: "Free cancellation up to 12 hours before departure." },
  { ...rte("Bangalore", "Hyderabad", "Mysore Road Bus Stop", "MGBS"), ...sched("23:00", "08:00"), name: "SRS Travels", operator: "SRS Travels", busType: "AC Semi-Sleeper", duration: "9h 00m", totalSeats: 40, fare: 699, rating: 4.1, totalReviews: 18900, amenities: ["Charging Point", "Reading Light", "Water Bottle", "Emergency Exit"], cancellationPolicy: "Free cancellation up to 24 hours before departure." },
  { ...rte("Bangalore", "Hyderabad", "KBS", "MGBS"), ...sched("20:00", "05:00"), name: "Vijayanand Travels", operator: "Vijayanand Travels", busType: "Non-AC Sleeper (2+1)", duration: "9h 00m", totalSeats: 40, fare: 549, rating: 3.9, totalReviews: 7650, amenities: ["Reading Light", "Emergency Exit", "Water Bottle"], cancellationPolicy: "No cancellation after departure. Free before 12 hours." },

  // ── Bangalore → Mumbai (10h) ──
  { ...rte("Bangalore", "Mumbai", "Majestic Bus Stand", "Dadar"), ...sched("20:30", "06:30"), name: "Morning Star Express", operator: "Morning Star Express", busType: "AC Sleeper (2+1)", duration: "10h 00m", totalSeats: 40, fare: 1499, rating: 4.6, totalReviews: 12400, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "Snacks", "WiFi", "Live Tracking"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Bangalore", "Mumbai", "Yeshwanthpur", "Borivali"), ...sched("19:00", "05:00"), name: "Neeta Travels", operator: "Neeta Travels", busType: "Volvo Multi-Axle AC Sleeper (1+2)", duration: "10h 00m", totalSeats: 30, fare: 2299, rating: 4.7, totalReviews: 22300, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking", "Entertainment", "Personal AC Vent", "Deep Sleeper", "Washroom"], cancellationPolicy: "Free cancellation up to 4 hours before departure. Full refund." },
  { ...rte("Bangalore", "Mumbai", "Kengeri Bus Terminal", "Dadar"), ...sched("22:00", "08:00"), name: "Mahalaxmi Travels", operator: "Mahalaxmi Travels", busType: "AC Semi-Sleeper", duration: "10h 00m", totalSeats: 40, fare: 999, rating: 4.0, totalReviews: 5800, amenities: ["Charging Point", "Reading Light", "Water Bottle", "Emergency Exit", "WiFi"], cancellationPolicy: "Free cancellation up to 12 hours before departure." },
  { ...rte("Bangalore", "Mumbai", "Nelamangala", "Dadar"), ...sched("21:00", "07:00"), name: "Dolphin Travels", operator: "Dolphin Travels", busType: "Non-AC Sleeper (2+1)", duration: "10h 00m", totalSeats: 40, fare: 799, rating: 3.7, totalReviews: 4350, amenities: ["Reading Light", "Water Bottle", "Emergency Exit"], cancellationPolicy: "No cancellation after boarding. Free before 24 hours." },

  // ── Mumbai → Pune (3h 30m) ──
  { ...rte("Mumbai", "Pune", "Dadar Bus Stop", "Swargate"), ...sched("06:00", "09:30"), name: "Neeta Travels", operator: "Neeta Travels", busType: "AC Seater (2+1)", duration: "3h 30m", totalSeats: 50, fare: 499, rating: 4.3, totalReviews: 31200, amenities: ["Charging Point", "Reading Light", "WiFi", "Water Bottle", "Reclining Seats"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Mumbai", "Pune", "Borivali", "Shivajinagar"), ...sched("07:00", "10:30"), name: "Dolphin Travels", operator: "Dolphin Travels", busType: "Non-AC Seater (2+2)", duration: "3h 30m", totalSeats: 50, fare: 299, rating: 3.6, totalReviews: 8900, amenities: ["Water Bottle", "Emergency Exit"], cancellationPolicy: "No cancellation after boarding. Free before 12 hours." },
  { ...rte("Mumbai", "Pune", "Andheri", "Swargate"), ...sched("08:30", "12:00"), name: "MSRTC", operator: "MSRTC", busType: "AC Semi-Sleeper", duration: "3h 30m", totalSeats: 40, fare: 399, rating: 3.9, totalReviews: 45600, amenities: ["Charging Point", "Reading Light"], cancellationPolicy: "Free cancellation up to 24 hours before departure." },

  // ── Mumbai → Ahmedabad (8h) ──
  { ...rte("Mumbai", "Ahmedabad", "Borivali", "Geeta Mandir"), ...sched("22:00", "06:00"), name: "Neeta Travels", operator: "Neeta Travels", busType: "AC Sleeper (2+1)", duration: "8h 00m", totalSeats: 40, fare: 1099, rating: 4.4, totalReviews: 18500, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Mumbai", "Ahmedabad", "Dadar", "Geeta Mandir"), ...sched("21:00", "05:00"), name: "Eagle Travels", operator: "Eagle Travels", busType: "Volvo Multi-Axle AC Sleeper (1+2)", duration: "8h 00m", totalSeats: 30, fare: 1699, rating: 4.6, totalReviews: 6700, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking", "LED TV", "Personal AC Vent", "Washroom"], cancellationPolicy: "Free cancellation up to 4 hours before departure. Full refund." },
  { ...rte("Mumbai", "Ahmedabad", "Andheri East", "Geeta Mandir"), ...sched("20:30", "04:30"), name: "GSRTC", operator: "GSRTC", busType: "Non-AC Sleeper (2+1)", duration: "8h 00m", totalSeats: 40, fare: 649, rating: 3.8, totalReviews: 23400, amenities: ["Reading Light", "Water Bottle", "Emergency Exit"], cancellationPolicy: "No cancellation after boarding. Free before 24 hours." },

  // ── Delhi → Jaipur (5h) ──
  { ...rte("Delhi", "Jaipur", "ISBT Kashmere Gate", "Sindhi Camp"), ...sched("22:30", "03:30"), name: "Rajdhani Express", operator: "Rajdhani Express", busType: "AC Sleeper (2+1)", duration: "5h 00m", totalSeats: 40, fare: 899, rating: 4.5, totalReviews: 11200, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Delhi", "Jaipur", "ISBT Anand Vihar", "Sindhi Camp"), ...sched("07:00", "12:00"), name: "Verma Travels", operator: "Verma Travels", busType: "AC Seater (2+1)", duration: "5h 00m", totalSeats: 50, fare: 549, rating: 4.1, totalReviews: 5400, amenities: ["Charging Point", "Reading Light", "WiFi", "Water Bottle"], cancellationPolicy: "Free cancellation up to 12 hours before departure." },
  { ...rte("Delhi", "Jaipur", "ISBT Sarai Kale Khan", "Sindhi Camp"), ...sched("06:00", "11:00"), name: "Sharma Travels", operator: "Sharma Travels", busType: "Non-AC Seater (2+2)", duration: "5h 00m", totalSeats: 50, fare: 349, rating: 3.7, totalReviews: 8900, amenities: ["Water Bottle"], cancellationPolicy: "No cancellation after departure. Free before 24 hours." },

  // ── Delhi → Chandigarh (5h) ──
  { ...rte("Delhi", "Chandigarh", "ISBT Kashmere Gate", "Sector 43 ISBT"), ...sched("07:30", "12:30"), name: "Laxmi Holidays", operator: "Laxmi Holidays", busType: "AC Semi-Sleeper", duration: "5h 00m", totalSeats: 40, fare: 649, rating: 4.2, totalReviews: 7800, amenities: ["Charging Point", "Reading Light", "Water Bottle", "WiFi", "Reclining Seats"], cancellationPolicy: "Free cancellation up to 8 hours before departure." },
  { ...rte("Delhi", "Chandigarh", "ISBT Anand Vihar", "Sector 43 ISBT"), ...sched("08:00", "13:00"), name: "RVK Travels", operator: "RVK Travels", busType: "Non-AC Seater (2+2)", duration: "5h 00m", totalSeats: 50, fare: 399, rating: 3.5, totalReviews: 3400, amenities: ["Water Bottle"], cancellationPolicy: "No cancellation after boarding. Free before 24 hours." },
  { ...rte("Delhi", "Chandigarh", "ISBT Sarai Kale Khan", "Sector 43 ISBT"), ...sched("21:00", "02:00"), name: "Haryana Roadways", operator: "Haryana Roadways", busType: "Non-AC Sleeper (2+1)", duration: "5h 00m", totalSeats: 40, fare: 499, rating: 3.4, totalReviews: 12500, amenities: ["Reading Light", "Emergency Exit"], cancellationPolicy: "No cancellation after boarding. Free before 12 hours." },

  // ── Hyderabad → Vijayawada (5h) ──
  { ...rte("Hyderabad", "Vijayawada", "MGBS", "Pandit Nehru Bus Station"), ...sched("07:00", "12:00"), name: "Jayaswal Travels", operator: "Jayaswal Travels", busType: "AC Seater (2+1)", duration: "5h 00m", totalSeats: 50, fare: 699, rating: 4.3, totalReviews: 6700, amenities: ["Charging Point", "Reading Light", "WiFi", "Water Bottle", "Reclining Seats"], cancellationPolicy: "Free cancellation up to 12 hours before departure." },
  { ...rte("Hyderabad", "Vijayawada", "JBS", "Pandit Nehru Bus Station"), ...sched("22:00", "03:00"), name: "Orange Tours", operator: "Orange Tours", busType: "Non-AC Sleeper (2+1)", duration: "5h 00m", totalSeats: 40, fare: 449, rating: 3.8, totalReviews: 4300, amenities: ["Reading Light", "Water Bottle"], cancellationPolicy: "No cancellation after departure. Free before 12 hours." },
  { ...rte("Hyderabad", "Vijayawada", "MGBS", "Pandit Nehru Bus Station"), ...sched("06:30", "11:30"), name: "TSRTC", operator: "TSRTC", busType: "AC Semi-Sleeper", duration: "5h 00m", totalSeats: 40, fare: 549, rating: 3.9, totalReviews: 32400, amenities: ["Charging Point", "Reading Light", "Emergency Exit"], cancellationPolicy: "Free cancellation up to 24 hours before departure." },

  // ── Chennai → Coimbatore (7h) ──
  { ...rte("Chennai", "Coimbatore", "Koyambedu", "Town Bus Stand"), ...sched("22:00", "05:00"), name: "KPN Travels", operator: "KPN Travels", busType: "AC Sleeper (2+1)", duration: "7h 00m", totalSeats: 40, fare: 949, rating: 4.4, totalReviews: 8900, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Chennai", "Coimbatore", "Tambaram", "Town Bus Stand"), ...sched("07:00", "14:00"), name: "SRM Travels", operator: "SRM Travels", busType: "AC Seater (2+1)", duration: "7h 00m", totalSeats: 50, fare: 599, rating: 4.0, totalReviews: 4500, amenities: ["Charging Point", "Reading Light", "Water Bottle"], cancellationPolicy: "Free cancellation up to 24 hours before departure." },
  { ...rte("Chennai", "Coimbatore", "Koyambedu", "Town Bus Stand"), ...sched("08:00", "15:00"), name: "TNSTC", operator: "TNSTC", busType: "Non-AC Semi-Sleeper", duration: "7h 00m", totalSeats: 45, fare: 379, rating: 3.6, totalReviews: 28900, amenities: ["Water Bottle", "Emergency Exit"], cancellationPolicy: "No cancellation after boarding. Free before 24 hours." },

  // ── Pune → Bangalore (12h) ──
  { ...rte("Pune", "Bangalore", "Swargate", "Majestic Bus Stand"), ...sched("19:00", "07:00"), name: "Neeta Travels", operator: "Neeta Travels", busType: "Volvo Multi-Axle AC Sleeper (1+2)", duration: "12h 00m", totalSeats: 30, fare: 2199, rating: 4.7, totalReviews: 16700, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking", "Entertainment", "Personal AC Vent", "Deep Sleeper", "Washroom"], cancellationPolicy: "Free cancellation up to 4 hours before departure. Full refund." },
  { ...rte("Pune", "Bangalore", "Shivajinagar", "Yeshwanthpur"), ...sched("20:00", "08:00"), name: "Sugama Tours", operator: "Sugama Tours", busType: "AC Sleeper (2+1)", duration: "12h 00m", totalSeats: 40, fare: 1299, rating: 4.3, totalReviews: 5400, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "Snacks", "WiFi"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Pune", "Bangalore", "Swargate", "Majestic Bus Stand"), ...sched("18:00", "06:00"), name: "VRL Travels", operator: "VRL Travels", busType: "Non-AC Sleeper (2+1)", duration: "12h 00m", totalSeats: 40, fare: 899, rating: 4.1, totalReviews: 21000, amenities: ["Reading Light", "Water Bottle", "Emergency Exit", "Live Tracking"], cancellationPolicy: "No cancellation after boarding. Free before 24 hours." },

  // ── Bangalore → Goa (8h) ──
  { ...rte("Bangalore", "Goa", "Majestic Bus Stand", "Panjim KTC Stand"), ...sched("21:00", "05:00"), name: "VRL Travels", operator: "VRL Travels", busType: "AC Sleeper (2+1)", duration: "8h 00m", totalSeats: 40, fare: 1399, rating: 4.5, totalReviews: 15600, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking", "Emergency Exit"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Bangalore", "Goa", "Yeshwanthpur", "Panjim KTC Stand"), ...sched("20:00", "04:00"), name: "Sugama Tours", operator: "Sugama Tours", busType: "Mercedes Benz Multi-Axle", duration: "8h 00m", totalSeats: 30, fare: 2599, rating: 4.8, totalReviews: 8900, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking", "LED TV", "Entertainment", "Personal AC Vent", "Deep Sleeper", "Washroom", "Snacks"], cancellationPolicy: "Free cancellation up to 4 hours before departure. Full refund." },
  { ...rte("Bangalore", "Goa", "Madiwala", "Panjim KTC Stand"), ...sched("22:30", "06:30"), name: "CityLink Express", operator: "CityLink Express", busType: "AC Semi-Sleeper", duration: "8h 00m", totalSeats: 40, fare: 949, rating: 4.0, totalReviews: 3200, amenities: ["Charging Point", "Reading Light", "Water Bottle", "WiFi"], cancellationPolicy: "Free cancellation up to 12 hours before departure." },

  // ── Mumbai → Goa (8h) ──
  { ...rte("Mumbai", "Goa", "Dadar", "Panjim KTC Stand"), ...sched("21:30", "05:30"), name: "Dolphin Travels", operator: "Dolphin Travels", busType: "AC Sleeper (2+1)", duration: "8h 00m", totalSeats: 40, fare: 1099, rating: 4.2, totalReviews: 7800, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "Live Tracking"], cancellationPolicy: "Free cancellation up to 6 hours before departure." },
  { ...rte("Mumbai", "Goa", "Borivali", "Panjim KTC Stand"), ...sched("20:00", "04:00"), name: "Neeta Travels", operator: "Neeta Travels", busType: "Volvo Multi-Axle AC Sleeper (1+2)", duration: "8h 00m", totalSeats: 30, fare: 1899, rating: 4.7, totalReviews: 14500, amenities: ["Charging Point", "Reading Light", "Blanket", "Water Bottle", "WiFi", "Live Tracking", "Personal AC Vent", "Deep Sleeper"], cancellationPolicy: "Free cancellation up to 4 hours before departure. Full refund." },
  { ...rte("Mumbai", "Goa", "Andheri", "Panjim KTC Stand"), ...sched("22:00", "06:00"), name: "Amarnath Travels", operator: "Amarnath Travels", busType: "Non-AC Sleeper (2+1)", duration: "8h 00m", totalSeats: 40, fare: 749, rating: 3.8, totalReviews: 4100, amenities: ["Reading Light", "Water Bottle", "Emergency Exit"], cancellationPolicy: "No cancellation after boarding. Free before 24 hours." },
];

function generateSeats(bus) {
  const seats = [];
  const total = bus.totalSeats;
  const isSleeper = bus.busType.includes("Sleeper") || bus.busType.includes("Multi-Axle") || bus.busType.includes("Benz");
  const half = Math.ceil(total / 2);

  const numBooked = Math.floor(total * (0.15 + Math.random() * 0.2));
  const bookedSet = new Set();
  const seed = bus.name.length + bus.fare;
  const seededRand = (i) => ((seed * 9301 + i * 49297) % 233280) / 233280;
  const sorted = Array.from({ length: total }, (_, i) => i).sort((a, b) => seededRand(a) - seededRand(b));
  for (let k = 0; k < numBooked; k++) bookedSet.add(sorted[k]);

  for (let i = 1; i <= total; i++) {
    const prefix = isSleeper ? (i <= half ? "L" : "U") : "";
    const seatNum = `${prefix}${i}`;
    const col = (i - 1) % 4;
    const isWindow = col === 0 || col === 3;
    const priceAdj = (isSleeper && prefix === "U" ? 70 : 0) + (isWindow ? 50 : 0);
    seats.push({
      number: seatNum,
      price: bus.fare + priceAdj,
      status: bookedSet.has(i - 1) ? "booked" : "available",
    });
  }
  return seats;
}

export async function seedBuses() {
  for (const raw of BUSES) {
    const busData = {
      name: raw.name,
      operator: raw.operator,
      busType: raw.busType,
      departure: { city: raw.depCity, time: raw.departure.time, date: raw.departure.date, address: raw.depAddr },
      arrival: { city: raw.arrCity, time: raw.arrival.time, date: raw.arrival.date, address: raw.arrAddr },
      duration: raw.duration,
      totalSeats: raw.totalSeats,
      fare: raw.fare,
      rating: raw.rating,
      totalReviews: raw.totalReviews,
      amenities: raw.amenities,
      cancellationPolicy: raw.cancellationPolicy,
    };
    busData.seats = generateSeats(busData);
    await Bus.create(busData);
  }
  console.log(`Seeded ${BUSES.length} buses across 12 routes`);
}

// ── TRAIN DATA ──
const TRAINS = [
  {
    name: "Shatabdi Express", trainNumber: "12027", operator: "Indian Railways",
    depCity: "Delhi", arrCity: "Lucknow", depAddr: "New Delhi Railway Station", arrAddr: "Lucknow Charbagh",
    depTime: "06:00", arrTime: "12:10", duration: "6h 10m", distance: "550 km",
    classes: [
      { code: "EC", name: "Executive Chair Car", fare: 2230, totalBerths: 56 },
      { code: "CC", name: "Chair Car", fare: 1040, totalBerths: 78 },
    ],
    rating: 4.5, totalReviews: 12800, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 4 hours before departure. 75% refund after."
  },
  {
    name: "Rajdhani Express", trainNumber: "12301", operator: "Indian Railways",
    depCity: "Delhi", arrCity: "Kolkata", depAddr: "New Delhi Railway Station", arrAddr: "Howrah Junction",
    depTime: "16:55", arrTime: "08:55", duration: "16h 00m", distance: "1440 km",
    classes: [
      { code: "1A", name: "First AC", fare: 5320, totalBerths: 18 },
      { code: "2A", name: "Second AC", fare: 3050, totalBerths: 54 },
      { code: "3A", name: "Third AC", fare: 2130, totalBerths: 64 },
    ],
    rating: 4.7, totalReviews: 24500, daysOfWeek: [1,3,5],
    cancellationPolicy: "Free cancellation up to 24 hours before departure. IRCTC rules apply."
  },
  {
    name: "Duronto Express", trainNumber: "12259", operator: "Indian Railways",
    depCity: "Delhi", arrCity: "Kolkata", depAddr: "New Delhi Railway Station", arrAddr: "Sealdah",
    depTime: "11:55", arrTime: "05:15", duration: "17h 20m", distance: "1453 km",
    classes: [
      { code: "1A", name: "First AC", fare: 4980, totalBerths: 18 },
      { code: "2A", name: "Second AC", fare: 2880, totalBerths: 54 },
      { code: "3A", name: "Third AC", fare: 2070, totalBerths: 64 },
      { code: "SL", name: "Sleeper", fare: 780, totalBerths: 72 },
    ],
    rating: 4.4, totalReviews: 8900, daysOfWeek: [2,4,6],
    cancellationPolicy: "Non-refundable after 24 hours before departure."
  },
  {
    name: "Garib Rath Express", trainNumber: "12215", operator: "Indian Railways",
    depCity: "Delhi", arrCity: "Jaipur", depAddr: "Delhi Sarai Rohilla", arrAddr: "Jaipur Junction",
    depTime: "14:25", arrTime: "20:25", duration: "6h 00m", distance: "303 km",
    classes: [
      { code: "3A", name: "Third AC", fare: 585, totalBerths: 64 },
    ],
    rating: 4.0, totalReviews: 5600, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 12 hours before departure."
  },
  {
    name: "Shatabdi Express", trainNumber: "12002", operator: "Indian Railways",
    depCity: "Delhi", arrCity: "Chandigarh", depAddr: "New Delhi Railway Station", arrAddr: "Chandigarh Junction",
    depTime: "07:20", arrTime: "10:50", duration: "3h 30m", distance: "260 km",
    classes: [
      { code: "CC", name: "Chair Car", fare: 660, totalBerths: 78 },
    ],
    rating: 4.6, totalReviews: 18200, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 2 hours before departure."
  },
  {
    name: "Karnataka Express", trainNumber: "12627", operator: "Indian Railways",
    depCity: "Bangalore", arrCity: "Delhi", depAddr: "KSR Bangalore City", arrAddr: "Hazrat Nizamuddin",
    depTime: "19:20", arrTime: "06:40", duration: "35h 20m", distance: "2366 km",
    classes: [
      { code: "2A", name: "Second AC", fare: 3840, totalBerths: 54 },
      { code: "3A", name: "Third AC", fare: 2730, totalBerths: 64 },
      { code: "SL", name: "Sleeper", fare: 1035, totalBerths: 72 },
    ],
    rating: 4.2, totalReviews: 31200, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "IRCTC cancellation policy as per railway rules. 50% refund after chart preparation."
  },
  {
    name: "Shatabdi Express", trainNumber: "12007", operator: "Indian Railways",
    depCity: "Chennai", arrCity: "Bangalore", depAddr: "Chennai Central", arrAddr: "KSR Bangalore City",
    depTime: "06:00", arrTime: "11:20", duration: "5h 20m", distance: "362 km",
    classes: [
      { code: "EC", name: "Executive Chair Car", fare: 1630, totalBerths: 56 },
      { code: "CC", name: "Chair Car", fare: 780, totalBerths: 78 },
    ],
    rating: 4.5, totalReviews: 15600, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 4 hours before departure."
  },
  {
    name: "Chennai Express", trainNumber: "12698", operator: "Indian Railways",
    depCity: "Chennai", arrCity: "Delhi", depAddr: "Chennai Central", arrAddr: "Hazrat Nizamuddin",
    depTime: "21:40", arrTime: "07:55", duration: "34h 15m", distance: "2180 km",
    classes: [
      { code: "2A", name: "Second AC", fare: 3580, totalBerths: 54 },
      { code: "3A", name: "Third AC", fare: 2520, totalBerths: 64 },
      { code: "SL", name: "Sleeper", fare: 960, totalBerths: 72 },
    ],
    rating: 4.1, totalReviews: 28700, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 24 hours before departure."
  },
  {
    name: "Deccan Queen", trainNumber: "12123", operator: "Indian Railways",
    depCity: "Mumbai", arrCity: "Pune", depAddr: "CSMT Mumbai", arrAddr: "Pune Junction",
    depTime: "07:15", arrTime: "10:25", duration: "3h 10m", distance: "192 km",
    classes: [
      { code: "CC", name: "Chair Car", fare: 450, totalBerths: 78 },
    ],
    rating: 4.3, totalReviews: 19800, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 2 hours before departure."
  },
  {
    name: "Shatabdi Express", trainNumber: "12051", operator: "Indian Railways",
    depCity: "Mumbai", arrCity: "Ahmedabad", depAddr: "Mumbai Central", arrAddr: "Ahmedabad Junction",
    depTime: "06:40", arrTime: "13:25", duration: "6h 45m", distance: "490 km",
    classes: [
      { code: "CC", name: "Chair Car", fare: 1120, totalBerths: 78 },
      { code: "EC", name: "Executive Chair Car", fare: 2560, totalBerths: 56 },
    ],
    rating: 4.4, totalReviews: 12300, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 4 hours before departure."
  },
  {
    name: "Hyderabad Express", trainNumber: "12723", operator: "Indian Railways",
    depCity: "Hyderabad", arrCity: "Bangalore", depAddr: "Hyderabad Deccan", arrAddr: "KSR Bangalore City",
    depTime: "19:10", arrTime: "07:50", duration: "12h 40m", distance: "765 km",
    classes: [
      { code: "2A", name: "Second AC", fare: 1890, totalBerths: 54 },
      { code: "3A", name: "Third AC", fare: 1340, totalBerths: 64 },
      { code: "SL", name: "Sleeper", fare: 510, totalBerths: 72 },
    ],
    rating: 4.2, totalReviews: 9800, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "IRCTC rules apply. 75% refund before 24 hours."
  },
  {
    name: "Vande Bharat Express", trainNumber: "22435", operator: "Indian Railways",
    depCity: "Delhi", arrCity: "Varanasi", depAddr: "New Delhi Railway Station", arrAddr: "Varanasi Junction",
    depTime: "06:00", arrTime: "12:15", duration: "6h 15m", distance: "690 km",
    classes: [
      { code: "EC", name: "Executive Chair Car", fare: 2870, totalBerths: 56 },
      { code: "CC", name: "Chair Car", fare: 1640, totalBerths: 78 },
    ],
    rating: 4.8, totalReviews: 21500, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 2 hours before departure."
  },
  {
    name: "Mysore Express", trainNumber: "12609", operator: "Indian Railways",
    depCity: "Bangalore", arrCity: "Mysore", depAddr: "KSR Bangalore City", arrAddr: "Mysore Junction",
    depTime: "07:00", arrTime: "09:30", duration: "2h 30m", distance: "140 km",
    classes: [
      { code: "CC", name: "Chair Car", fare: 280, totalBerths: 78 },
      { code: "2S", name: "Second Sitting", fare: 90, totalBerths: 108 },
    ],
    rating: 4.0, totalReviews: 9200, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 1 hour before departure."
  },
  {
    name: "Konark Express", trainNumber: "11019", operator: "Indian Railways",
    depCity: "Mumbai", arrCity: "Goa", depAddr: "CSMT Mumbai", arrAddr: "Madgaon Junction",
    depTime: "11:00", arrTime: "01:30", duration: "14h 30m", distance: "740 km",
    classes: [
      { code: "2A", name: "Second AC", fare: 1840, totalBerths: 54 },
      { code: "3A", name: "Third AC", fare: 1280, totalBerths: 64 },
      { code: "SL", name: "Sleeper", fare: 490, totalBerths: 72 },
    ],
    rating: 4.0, totalReviews: 7600, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "IRCTC cancellation policy as per railway rules."
  },
  {
    name: "Tejas Express", trainNumber: "22119", operator: "Indian Railways",
    depCity: "Mumbai", arrCity: "Goa", depAddr: "CSMT Mumbai", arrAddr: "Madgaon Junction",
    depTime: "05:00", arrTime: "12:30", duration: "7h 30m", distance: "580 km",
    classes: [
      { code: "CC", name: "Chair Car", fare: 1490, totalBerths: 78 },
      { code: "EC", name: "Executive Chair Car", fare: 3190, totalBerths: 56 },
    ],
    rating: 4.6, totalReviews: 11200, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Full refund before 24 hours. 50% refund before 12 hours."
  },
  {
    name: "Pune Express", trainNumber: "11023", operator: "Indian Railways",
    depCity: "Mumbai", arrCity: "Pune", depAddr: "Dadar", arrAddr: "Pune Junction",
    depTime: "06:30", arrTime: "09:55", duration: "3h 25m", distance: "192 km",
    classes: [
      { code: "CC", name: "Chair Car", fare: 410, totalBerths: 78 },
      { code: "2S", name: "Second Sitting", fare: 140, totalBerths: 108 },
    ],
    rating: 3.9, totalReviews: 14300, daysOfWeek: [1,2,3,4,5,6,7],
    cancellationPolicy: "Free cancellation up to 1 hour before departure."
  },
];

function generateTrainBerths(train) {
  const berths = [];
  const positions = ["lower", "middle", "upper", "lower", "upper"];
  const classConfig = {
    "1A": { coachPrefix: "HA", berthsPerCoach: 18, cols: 2 },
    "2A": { coachPrefix: "A", berthsPerCoach: 54, cols: 4 },
    "3A": { coachPrefix: "B", berthsPerCoach: 64, cols: 4 },
    "SL": { coachPrefix: "S", berthsPerCoach: 72, cols: 4 },
    "2S": { coachPrefix: "D", berthsPerCoach: 108, cols: 4 },
    "CC": { coachPrefix: "C", berthsPerCoach: 78, cols: 4 },
    "EC": { coachPrefix: "E", berthsPerCoach: 56, cols: 3 },
  };

  const totalBerths = train.classes.reduce((s, c) => s + c.totalBerths, 0);
  const numBooked = Math.floor(totalBerths * (0.1 + Math.random() * 0.15));
  const bookedSet = new Set();
  const sorted = Array.from({ length: totalBerths }, (_, i) => i).sort(() => Math.random() - 0.5);
  for (let k = 0; k < numBooked; k++) bookedSet.add(sorted[k]);
  let idx = 0;

  for (const cls of train.classes) {
    const cfg = classConfig[cls.code] || { coachPrefix: "X", berthsPerCoach: 72, cols: 4 };
    const numCoaches = Math.ceil(cls.totalBerths / cfg.berthsPerCoach);

    for (let c = 0; c < numCoaches; c++) {
      const coach = `${cfg.coachPrefix}${c + 1}`;
      const berthsInCoach = Math.min(cfg.berthsPerCoach, cls.totalBerths - c * cfg.berthsPerCoach);

      for (let b = 1; b <= berthsInCoach; b++) {
        const pos = positions[(b - 1) % positions.length];
        berths.push({
          number: `${coach}-${b}`,
          coach,
          class: cls.code,
          price: cls.fare + (pos === "upper" ? 30 : pos === "middle" ? 15 : pos === "side-upper" ? 20 : 0),
          status: bookedSet.has(idx++) ? "booked" : "available",
          position: pos,
        });
      }
    }
  }

  return berths;
}

export async function seedTrains() {
  for (const raw of TRAINS) {
    const existing = await Train.findOne({ trainNumber: raw.trainNumber, "departure.city": raw.depCity, "arrival.city": raw.arrCity });
    if (existing) continue;

    const trainData = {
      name: raw.name,
      trainNumber: raw.trainNumber,
      operator: raw.operator,
      departure: { city: raw.depCity, time: raw.depTime, date: d0(), station: raw.depAddr },
      arrival: { city: raw.arrCity, time: raw.arrTime, date: raw.depTime > raw.arrTime ? tomorrow() : d0(), station: raw.arrAddr },
      duration: raw.duration,
      distance: raw.distance,
      classes: raw.classes,
      rating: raw.rating,
      totalReviews: raw.totalReviews,
      daysOfWeek: raw.daysOfWeek,
      cancellationPolicy: raw.cancellationPolicy,
    };
    trainData.berths = generateTrainBerths(trainData);
    await Train.create(trainData);
  }
  console.log(`Seeded ${TRAINS.length} trains across popular routes`);
}

async function run() {
  const { connectDB } = await import("./config/db.js");
  await connectDB();
  await seedBuses();
  await seedTrains();
  process.exit(0);
}

const isMain = process.argv[1]?.includes("seed");
if (isMain) {
  run().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
