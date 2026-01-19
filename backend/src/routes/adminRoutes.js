const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/roleMiddleware");

const {
  createUnit,
  getAllUnits,
  adminDashboard,
  getMembersReport,
  exportMembersCSV,
} = require("../controllers/adminController");

// ✅ Admin - Create Unit
router.post("/units", protect, adminOnly, createUnit);

// ✅ Admin - List Units
router.get("/units", protect, adminOnly, getAllUnits);

// ✅ Admin - Dashboard
router.get("/dashboard", protect, adminOnly, adminDashboard);

// ✅ Admin - Members report
router.get("/members", protect, adminOnly, getMembersReport);

// ✅ Admin - Export CSV report
router.get("/members/export/csv", protect, adminOnly, exportMembersCSV);

module.exports = router;
