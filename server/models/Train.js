import mongoose from "mongoose";

const berthSchema = new mongoose.Schema({
  number: { type: String, required: true },
  coach: { type: String, required: true },
  class: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ["available", "booked", "blocked"], default: "available" },
  position: { type: String, enum: ["lower", "middle", "upper", "side-lower", "side-upper"], default: "lower" },
});

const trainSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    trainNumber: { type: String, required: true, trim: true },
    operator: { type: String, default: "Indian Railways", trim: true },
    departure: {
      city: { type: String, required: true, trim: true },
      time: { type: String, required: true },
      date: { type: Date, required: true },
      station: { type: String, trim: true },
      platform: { type: String },
    },
    arrival: {
      city: { type: String, required: true, trim: true },
      time: { type: String, required: true },
      date: { type: Date, required: true },
      station: { type: String, trim: true },
      platform: { type: String },
    },
    duration: { type: String, required: true },
    distance: { type: String },
    classes: [{
      code: { type: String, required: true },
      name: { type: String, required: true },
      fare: { type: Number, required: true },
      totalBerths: { type: Number, required: true },
    }],
    berths: [berthSchema],
    rating: { type: Number, default: 4.0, min: 0, max: 5 },
    totalReviews: { type: Number, default: 0 },
    daysOfWeek: [{ type: Number, min: 0, max: 6 }],
    cancellationPolicy: { type: String, default: "IRCTC cancellation policy as per railway rules" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

trainSchema.index({ "departure.city": 1, "arrival.city": 1, "departure.date": 1 });

export default mongoose.model("Train", trainSchema);
