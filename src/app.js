import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";

import questionRoutes from "./routes/question.routes.js";
import battleRoutes from "./routes/battle.routes.js";
import adminBattleRoutes from "./routes/admin.battle.routes.js";

// Middlewares
// import errorHandler from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

app.use("/api/questions", questionRoutes);
app.use("/api/battles", battleRoutes);
app.use("/api/admin/battles", adminBattleRoutes);

export default app;
