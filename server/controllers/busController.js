import Bus from "../models/Bus.js";
import busApi from "../services/busApiService.js";
import { AppError } from "../middleware/errorHandler.js";

function generateSeats(bus) {
  const seats = [];
  const total = bus.totalSeats;
  const isSleeper = bus.busType.includes("Sleeper") || bus.busType.includes("Multi-Axle") || bus.busType.includes("Benz");
  const half = Math.ceil(total / 2);
  const numBooked = Math.floor(total * (0.1 + Math.random() * 0.15));
  const bookedSet = new Set();
  const candidates = Array.from({ length: total }, (_, i) => i).sort(() => Math.random() - 0.5);
  for (let k = 0; k < numBooked; k++) bookedSet.add(candidates[k]);

  for (let i = 1; i <= total; i++) {
    const prefix = isSleeper ? (i <= half ? "L" : "U") : "";
    const col = (i - 1) % 4;
    const isWindow = col === 0 || col === 3;
    const priceAdj = (isSleeper && prefix === "U" ? 70 : 0) + (isWindow ? 50 : 0);
    seats.push({
      number: `${prefix}${i}`,
      price: bus.fare + priceAdj,
      status: bookedSet.has(i - 1) ? "booked" : "available",
    });
  }
  return seats;
}

export const searchBuses = async (req, res, next) => {
  try {
    const { from, to, date, busType, sort } = req.query;

    if (!from || !to || !date) {
      throw new AppError("from, to, and date are required", 400);
    }

    const queryDate = new Date(date);
    const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));

    const filter = {
      "departure.city": { $regex: new RegExp(from, "i") },
      "arrival.city": { $regex: new RegExp(to, "i") },
      "departure.date": { $gte: startOfDay, $lte: endOfDay },
      isActive: true,
    };

    if (busType) {
      filter.busType = { $regex: new RegExp(busType.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") };
    }

    let sortObj = { departure: 1 };
    if (sort === "price_asc") sortObj = { fare: 1 };
    if (sort === "price_desc") sortObj = { fare: -1 };
    if (sort === "rating") sortObj = { rating: -1 };
    if (sort === "duration") sortObj = { duration: 1 };

    const dbBuses = await Bus.find(filter).sort(sortObj);

    let apiBuses = null;
    if (busApi.enabled) {
      try {
        apiBuses = await busApi.searchBuses(from, to, date);
        if (apiBuses) {
          for (const apiBus of apiBuses) {
            const exists = dbBuses.some(
              (db) => db.operator === apiBus.operator && db.busType === apiBus.busType
            );
            if (!exists) {
              apiBus.seats = generateSeats(apiBus);
              const created = await Bus.create(apiBus);
              dbBuses.push(created);
            }
          }
        }
      } catch (e) {
        console.error("Live API error, using seed data only:", e.message);
      }
    }

    const seen = new Set();
    const uniqueBuses = [];
    for (const b of dbBuses) {
      const key = `${b.operator}-${b.busType}-${b.departure.time}`;
      if (!seen.has(key)) { seen.add(key); uniqueBuses.push(b); }
    }

    const grouped = uniqueBuses.reduce((acc, bus) => {
      if (!acc[bus.operator]) acc[bus.operator] = [];
      acc[bus.operator].push(bus);
      return acc;
    }, {});

    res.json({
      success: true,
      count: uniqueBuses.length,
      operators: Object.keys(grouped),
      buses: uniqueBuses,
      hasLiveData: !!apiBuses,
    });
  } catch (err) {
    next(err);
  }
};

export const getBusById = async (req, res, next) => {
  try {
    const bus = await Bus.findById(req.params.id);
    if (!bus) throw new AppError("Bus not found", 404);
    res.json({ success: true, bus });
  } catch (err) {
    next(err);
  }
};

export const getSeatLayout = async (req, res, next) => {
  try {
    const bus = await Bus.findById(req.params.id).select("seats name busType totalSeats");
    if (!bus) throw new AppError("Bus not found", 404);
    res.json({ success: true, seats: bus.seats, busName: bus.name, busType: bus.busType });
  } catch (err) {
    next(err);
  }
};

export const getCities = async (req, res, next) => {
  try {
    const cities = await Bus.distinct("departure.city");
    res.json({ success: true, cities: cities.sort() });
  } catch (err) {
    next(err);
  }
};
