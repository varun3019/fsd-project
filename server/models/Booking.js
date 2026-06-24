import mongoose from "mongoose";

const passengerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  seatNumber: { type: String, required: true },
});

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    vehicleType: { type: String, enum: ["bus", "train"], default: "bus" },
    bus: { type: mongoose.Schema.Types.ObjectId, ref: "Bus" },
    train: { type: mongoose.Schema.Types.ObjectId, ref: "Train" },
    bookingId: { type: String, unique: true },
    passengers: [passengerSchema],
    seats: [{ seatNumber: String, price: Number }],
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
    payment: {
      razorpayOrderId: String,
      razorpayPaymentId: String,
      razorpaySignature: String,
      status: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
    },
    boardingPoint: { type: String, trim: true },
    dropPoint: { type: String, trim: true },
    contact: {
      phone: { type: String, required: true },
      email: { type: String, required: true },
    },
  },
  { timestamps: true }
);

bookingSchema.pre("save", function (next) {
  if (!this.bookingId) {
    this.bookingId = `OB${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
  }
  next();
});

export default mongoose.model("Booking", bookingSchema);
