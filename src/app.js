require("./models/User");
const express = require("express");
const cors = require("cors");
const { errorHandler } = require("./middleware/errorHandler");

const hotelRouter = require("./modules/hotel/hotel.routes");
const {
  hotelValetRouter,
  valetRouter,
} = require("./modules/valet/valet.routes");
const {
  hotelPlanningRouter,
  planningRouter,
  dailyPlanRouter,
} = require("./modules/planning/planning.routes");

const app = express();

app.use(cors());
app.use(express.json());

// Healthcheck
app.get("/health", (_req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString() }),
);

// Hôtels (inclut les routes /hotels/:id/rooms)
app.use("/hotels", hotelRouter);

// Valets
app.use("/hotels/:hotelId/valets", hotelValetRouter);
app.use("/valets", valetRouter);

// Planning
app.use("/hotels/:hotelId/plannings", hotelPlanningRouter);
app.use("/plannings", planningRouter);
app.use("/daily-plans", dailyPlanRouter);

// 404
app.use((_req, res) => res.status(404).json({ error: "Route introuvable." }));

// Gestionnaire d'erreurs
app.use(errorHandler);

module.exports = app;
