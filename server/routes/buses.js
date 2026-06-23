import { Router } from "express";
import { searchBuses, getBusById, getSeatLayout, getCities } from "../controllers/busController.js";

const router = Router();

router.get("/search", searchBuses);
router.get("/cities", getCities);
router.get("/:id", getBusById);
router.get("/:id/seats", getSeatLayout);

export default router;
