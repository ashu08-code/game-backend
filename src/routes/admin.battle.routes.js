import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
// import { adminOnly } from "../middlewares/admin.middleware.js";
import { createBattleByAdmin } from "../controllers/admin.battle.controller.js";

const router = express.Router();

router.post("/create", protect, createBattleByAdmin);

export default router;
