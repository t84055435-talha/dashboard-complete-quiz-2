// routes/authRoutes.js
// routes/authRoutes.js
const express = require("express");
const { signup, login, forgotPassword } = require("../controllers/authController");

const router = express.Router();

// POST /api/auth/signup
router.post("/signup", signup);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);

module.exports = router;
