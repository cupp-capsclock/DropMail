const router = require("express").Router();
const rateLimit = require("express-rate-limit");
const ctrl = require("../controllers/inboxController");
const requireSession = require("../middleware/session");
const { validateCreate, validateMessageId } = require("../middleware/validate");

const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const createLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Terlalu sering membuat alamat. Coba lagi beberapa menit lagi." },
});

router.post("/", createLimiter, validateCreate, ah(ctrl.create));
router.get("/", requireSession, ah(ctrl.list));
router.get("/messages/:id", requireSession, validateMessageId, ah(ctrl.read));
router.delete("/", requireSession, ah(ctrl.remove));

module.exports = router;
