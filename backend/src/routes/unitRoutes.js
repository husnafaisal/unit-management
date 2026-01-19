const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { unitOnly } = require("../middleware/roleMiddleware");

const {
  unitDashboard,
  addMember,
  getMembers,
  updateMember,
  deleteMember,
  exportUnitMembersCSV,
} = require("../controllers/unitController");

// ✅ Unit dashboard
router.get("/dashboard", protect, unitOnly, unitDashboard);

// ✅ Member CRUD
router.post("/members", protect, unitOnly, addMember);
router.get("/members", protect, unitOnly, getMembers);
router.put("/members/:id", protect, unitOnly, updateMember);
router.delete("/members/:id", protect, unitOnly, deleteMember);

// ✅ Export CSV for unit
router.get("/members/export/csv", protect, unitOnly, exportUnitMembersCSV);

module.exports = router;
