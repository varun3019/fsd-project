import Booking from "../models/Booking.js";
import Bus from "../models/Bus.js";
import { AppError } from "../middleware/errorHandler.js";
import Razorpay from "razorpay";

let razorpayInstance;

function getRazorpay() {
  if (!razorpayInstance) {
    razorpayInstance = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return razorpayInstance;
}

export const createOrder = async (req, res, next) => {
  try {
    const { busId, seats: seatNumbers, passengers, boardingPoint, dropPoint, contact } = req.body;

    const bus = await Bus.findById(busId);
    if (!bus) throw new AppError("Bus not found", 404);

    const selectedSeats = bus.seats.filter((s) => seatNumbers.includes(s.number));
    const unavailable = selectedSeats.filter((s) => s.status !== "available");
    if (unavailable.length > 0) {
      throw new AppError(`Seats ${unavailable.map((s) => s.number).join(", ")} are not available`, 400);
    }

    const totalAmount = selectedSeats.reduce((sum, s) => sum + s.price, 0);

    const booking = await Booking.create({
      user: req.user._id,
      bus: busId,
      passengers,
      seats: selectedSeats.map((s) => ({ seatNumber: s.number, price: s.price })),
      totalAmount,
      boardingPoint,
      dropPoint,
      contact,
    });

    let razorpayOrder = null;
    try {
      const rzp = getRazorpay();
      razorpayOrder = await rzp.orders.create({
        amount: totalAmount * 100,
        currency: "INR",
        receipt: booking.bookingId,
        notes: { bookingId: booking.bookingId },
      });
      booking.payment.razorpayOrderId = razorpayOrder.id;
      await booking.save();
    } catch {
      booking.status = "confirmed";
      booking.payment.status = "paid";
      await booking.save();
    }

    res.status(201).json({
      success: true,
      booking,
      razorpayOrder,
    });
  } catch (err) {
    next(err);
  }
};

export const verifyPayment = async (req, res, next) => {
  try {
    const { bookingId, razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;

    const booking = await Booking.findOne({ bookingId });
    if (!booking) throw new AppError("Booking not found", 404);

    booking.payment.razorpayPaymentId = razorpayPaymentId;
    booking.payment.razorpaySignature = razorpaySignature;
    booking.payment.status = "paid";
    booking.status = "confirmed";
    await booking.save();

    const bus = await Bus.findById(booking.bus);
    if (bus) {
      for (const seat of booking.seats) {
        const busSeat = bus.seats.find((s) => s.number === seat.seatNumber);
        if (busSeat) busSeat.status = "booked";
      }
      await bus.save();
    }

    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

export const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("bus", "name operator departure arrival busType")
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (err) {
    next(err);
  }
};

export const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findOne({
      bookingId: req.params.bookingId,
    }).populate("bus", "name operator departure arrival busType");

    if (!booking) throw new AppError("Booking not found", 404);

    if (booking.user.toString() !== req.user._id.toString()) {
      throw new AppError("Not authorized", 403);
    }

    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) throw new AppError("Booking not found", 404);

    if (booking.user.toString() !== req.user._id.toString()) {
      throw new AppError("Not authorized", 403);
    }

    if (booking.status === "cancelled") throw new AppError("Booking already cancelled", 400);

    booking.status = "cancelled";
    booking.payment.status = "refunded";
    await booking.save();

    const bus = await Bus.findById(booking.bus);
    if (bus) {
      for (const seat of booking.seats) {
        const busSeat = bus.seats.find((s) => s.number === seat.seatNumber);
        if (busSeat) busSeat.status = "available";
      }
      await bus.save();
    }

    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};
