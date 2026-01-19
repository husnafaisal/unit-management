const Member = require("../models/Member");
const { Parser } = require("json2csv");
const mongoose = require("mongoose");

// ✅ Unit Dashboard (Counts for this unit)
exports.unitDashboard = async (req, res) => {
  try {
    const unitId = req.user.unitId;

    const totalMembers = await Member.countDocuments({ unitId });

    const statusCounts = await Member.aggregate([
      { $match: { unitId: new mongoose.Types.ObjectId(unitId) } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    res.json({ totalMembers, statusCounts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Add Member
exports.addMember = async (req, res) => {
  try {
    const unitId = req.user.unitId;
    const { name, mobile, status, bm } = req.body;

    if (!name || !mobile || !status || !bm) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const member = await Member.create({
      unitId,
      name,
      mobile,
      status,
      bm,
    });

    res.json({ message: "✅ Member added successfully", member });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Members (Unit)
exports.getMembers = async (req, res) => {
  try {
    const unitId = req.user.unitId;
    const members = await Member.find({ unitId }).sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update Member
exports.updateMember = async (req, res) => {
  try {
    const unitId = req.user.unitId;
    const { id } = req.params;

    const member = await Member.findOne({ _id: id, unitId });
    if (!member) return res.status(404).json({ message: "Member not found" });

    const updated = await Member.findByIdAndUpdate(id, req.body, { new: true });

    res.json({ message: "✅ Member updated successfully", updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete Member
exports.deleteMember = async (req, res) => {
  try {
    const unitId = req.user.unitId;
    const { id } = req.params;

    const member = await Member.findOne({ _id: id, unitId });
    if (!member) return res.status(404).json({ message: "Member not found" });

    await Member.findByIdAndDelete(id);

    res.json({ message: "✅ Member deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Export CSV (Unit)
exports.exportUnitMembersCSV = async (req, res) => {
  try {
    const unitId = req.user.unitId;

    const members = await Member.find({ unitId });

    const data = members.map((m) => ({
      Name: m.name,
      Mobile: m.mobile,
      Status: m.status,
      BM: m.bm,
      CreatedAt: m.createdAt,
    }));

    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("unit_members.csv");
    return res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
