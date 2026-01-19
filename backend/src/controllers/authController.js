const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");
const Unit = require("../models/Unit");

// ✅ Generate Token
const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// ✅ Admin Login
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = generateToken({ id: admin._id, role: "admin" });

    res.json({
      message: "Admin login success",
      token,
      admin: { id: admin._id, email: admin.email },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Unit Login
exports.unitLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const unit = await Unit.findOne({ username });
    if (!unit) return res.status(400).json({ message: "Unit not found" });

    const isMatch = await bcrypt.compare(password, unit.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    const token = generateToken({ id: unit._id, role: "unit", unitId: unit._id });

    res.json({
      message: "Unit login success",
      token,
      unit: { id: unit._id, unitName: unit.unitName, username: unit.username },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
