// File: server/controllers/user.js

const router = require("express").Router();
const { register, login, logout, userDetails } = require("../services/user");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logout);
router.get("/userDetails", authMiddleware, userDetails);

module.exports = router;
