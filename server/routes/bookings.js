import { Router } from "express";
import {
  createOrder,
  verifyPayment,
  getMyBookings,
  getBookingById,
  cancelBooking,
} from "../controllers/bookingController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);

router.post("/create", createOrder);
router.post("/verify", verifyPayment);
router.get("/", getMyBookings);
router.get("/:bookingId", getBookingById);
router.put("/:id/cancel", cancelBooking);

export default router;
