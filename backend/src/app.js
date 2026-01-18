const express = require("express");
const cors = require("cors");

const ordersRoutes = require("./routes/orders.routes");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use("/api/orders", ordersRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
