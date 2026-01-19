const express = require("express");
const router = express.Router();

const { adminLogin, unitLogin } = require("../controllers/authController");

// Admin login
router.post("/admin/login", adminLogin);

// Unit login
router.post("/unit/login", unitLogin);

module.exports = router;
