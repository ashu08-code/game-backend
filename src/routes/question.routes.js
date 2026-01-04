import express from "express";
import { protect } from "../middlewares/auth.middleware.js";
// import { adminOnly } from "../middlewares/admin.middleware.js";

import {
  createQuestion,
  getQuestions,
  updateQuestion,
  deleteQuestion,
} from "../controllers/question.controller.js";

const router = express.Router();

/**
 * USER
 */
router.get("/", protect, getQuestions);

/**
 * ADMIN
 */
router.post("/", protect, createQuestion);
router.put("/:id", protect, updateQuestion);
router.delete("/:id", protect, deleteQuestion);

export default router;
