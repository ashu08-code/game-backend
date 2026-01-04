import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
import {
  getAvailableBattles,
  joinBattle,
  getBattleQuestions,
} from "../controllers/battle.controller.js";

const router = express.Router();

router.get("/", protect, getAvailableBattles);
router.post("/join/:id", protect, joinBattle);
router.get("/:id/questions", protect, getBattleQuestions);

export default router;
