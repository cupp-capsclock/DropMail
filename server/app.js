const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const cfg = require("./config/config");
const inboxRoutes = require("./routes/inboxRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({
  origin(origin, cb) { cb(null, !origin || cfg.clientOrigins.includes(origin)); },
  methods: ["GET", "POST", "DELETE"],
  allowedHeaders: ["Content-Type", "X-Inbox-Session"],
  maxAge: 600,
}));
app.use(express.json({ limit: "2kb" }));
app.use("/api", rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Terlalu banyak permintaan. Coba lagi sebentar." },
}));

app.get("/api/health", (req, res) => res.json({ ok: true, service: "DropMail by MkdirCup" }));
app.use("/api/inbox", inboxRoutes);
app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(cfg.port, () => console.log(`DropMail API berjalan di port ${cfg.port}`));
}
module.exports = app;
