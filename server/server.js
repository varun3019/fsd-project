import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.js";
import busRoutes from "./routes/buses.js";
import trainRoutes from "./routes/trains.js";
import bookingRoutes from "./routes/bookings.js";
import Bus from "./models/Bus.js";
import Train from "./models/Train.js";
import busApi from "./services/busApiService.js";
import { seedBuses, seedTrains } from "./seed.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/buses", busRoutes);
app.use("/api/trains", trainRoutes);
app.use("/api/bookings", bookingRoutes);

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "OrbitBus API is running" });
});

app.use(errorHandler);

async function start() {
  const { isMemoryServer } = await connectDB();

  busApi.init(process.env.PARSE_API_KEY);

  const busCount = await Bus.countDocuments();
  if (busCount === 0) {
    console.log("Seeding database with sample buses...");
    await seedBuses();
  }

  const trainCount = await Train.countDocuments();
  if (trainCount === 0) {
    console.log("Seeding database with sample trains...");
    await seedTrains();
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    if (isMemoryServer) console.log("Using in-memory MongoDB (data resets on restart)");
  });
}

start();
