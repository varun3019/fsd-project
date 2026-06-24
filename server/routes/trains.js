import { Router } from "express";
import { searchTrains, getTrainById, getBerthLayout, getStations } from "../controllers/trainController.js";

const router = Router();

router.get("/search", searchTrains);
router.get("/stations", getStations);
router.get("/:id", getTrainById);
router.get("/:id/berths", getBerthLayout);

export default router;
