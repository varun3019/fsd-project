import Train from "../models/Train.js";
import { AppError } from "../middleware/errorHandler.js";

function generateBerths(train) {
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

  const numBooked = Math.floor(train.classes.reduce((s, c) => s + c.totalBerths, 0) * (0.1 + Math.random() * 0.15));
  const bookedSet = new Set();
  const sorted = Array.from({ length: numBooked }, (_, i) => i).sort(() => Math.random() - 0.5);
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

export const searchTrains = async (req, res, next) => {
  try {
    const { from, to, date, class: travelClass, sort } = req.query;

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

    if (travelClass) {
      filter["classes.code"] = travelClass.toUpperCase();
    }

    let sortObj = { "departure.time": 1 };
    if (sort === "price_asc") sortObj = { "classes.0.fare": 1 };
    if (sort === "price_desc") sortObj = { "classes.0.fare": -1 };
    if (sort === "rating") sortObj = { rating: -1 };
    if (sort === "duration") sortObj = { duration: 1 };

    const trains = await Train.find(filter).sort(sortObj);

    const grouped = trains.reduce((acc, train) => {
      if (!acc[train.operator]) acc[train.operator] = [];
      acc[train.operator].push(train);
      return acc;
    }, {});

    res.json({
      success: true,
      count: trains.length,
      operators: Object.keys(grouped),
      trains,
    });
  } catch (err) {
    next(err);
  }
};

export const getTrainById = async (req, res, next) => {
  try {
    const train = await Train.findById(req.params.id);
    if (!train) throw new AppError("Train not found", 404);
    res.json({ success: true, train });
  } catch (err) {
    next(err);
  }
};

export const getBerthLayout = async (req, res, next) => {
  try {
    const train = await Train.findById(req.params.id).select("berths name trainNumber classes");
    if (!train) throw new AppError("Train not found", 404);
    res.json({ success: true, berths: train.berths, trainName: train.name, trainNumber: train.trainNumber, classes: train.classes });
  } catch (err) {
    next(err);
  }
};

export const getStations = async (req, res, next) => {
  try {
    const cities = await Train.distinct("departure.city");
    res.json({ success: true, stations: cities.sort() });
  } catch (err) {
    next(err);
  }
};
