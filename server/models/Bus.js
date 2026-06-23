import mongoose from "mongoose";

const seatSchema = new mongoose.Schema({
  number: { type: String, required: true },
  isAC: { type: Boolean, default: false },
  price: { type: Number, required: true },
  status: { type: String, enum: ["available", "booked", "blocked"], default: "available" },
});

const busSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    busType: { type: String, required: true },
    operator: { type: String, required: true, trim: true },
    departure: {
      city: { type: String, required: true, trim: true },
      time: { type: String, required: true },
      date: { type: Date, required: true },
      address: { type: String, trim: true },
    },
    arrival: {
      city: { type: String, required: true, trim: true },
      time: { type: String, required: true },
      date: { type: Date, required: true },
      address: { type: String, trim: true },
    },
    duration: { type: String, required: true },
    totalSeats: { type: Number, required: true },
    seats: [seatSchema],
    fare: { type: Number, required: true },
    rating: { type: Number, default: 4.0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    amenities: [{ type: String }],
    cancellationPolicy: { type: String, default: "Free cancellation before 24 hours" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Bus", busSchema);
