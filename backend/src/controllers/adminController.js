const bcrypt = require("bcryptjs");
const Unit = require("../models/Unit");
const Member = require("../models/Member");
const { Parser } = require("json2csv");

// ✅ Create Unit (Admin)  (NOW WITH unitType)
exports.createUnit = async (req, res) => {
  try {
    const { unitName, unitType, username, password } = req.body;

    if (!unitName || !unitType || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const exists = await Unit.findOne({ username });
    if (exists) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const unit = await Unit.create({
      unitName,
      unitType, // ✅ MALE / FEMALE
      username,
      password: hashedPassword,
    });

    res.json({
      message: "✅ Unit created successfully",
      unit: {
        id: unit._id,
        unitName: unit.unitName,
        unitType: unit.unitType,
        username: unit.username,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get All Units (Admin)
exports.getAllUnits = async (req, res) => {
  try {
    const units = await Unit.find().select("-password").sort({ createdAt: -1 });
    res.json(units);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Admin Dashboard (Totals + Status Counts)
exports.adminDashboard = async (req, res) => {
  try {
    const totalUnits = await Unit.countDocuments();
    const totalMembers = await Member.countDocuments();

    const statusCounts = await Member.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    res.json({
      totalUnits,
      totalMembers,
      statusCounts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get Members Report (Filter by unitId or unitType)
exports.getMembersReport = async (req, res) => {
  try {
    const { unitId, unitType } = req.query;

    let members;

    // ✅ Filter by Unit ID
    if (unitId) {
      members = await Member.find({ unitId }).populate(
        "unitId",
        "unitName username unitType"
      );
    }

    // ✅ Filter by Male/Female unitType
    else if (unitType) {
      const units = await Unit.find({ unitType }).select("_id");
      const unitIds = units.map((u) => u._id);

      members = await Member.find({ unitId: { $in: unitIds } }).populate(
        "unitId",
        "unitName username unitType"
      );
    }

    // ✅ No filter = All members
    else {
      members = await Member.find().populate(
        "unitId",
        "unitName username unitType"
      );
    }

    res.json(members);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Export CSV (Admin) (Filter by unitId or unitType)
exports.exportMembersCSV = async (req, res) => {
  try {
    const { unitId, unitType } = req.query;

    let members;

    // ✅ Filter by Unit ID
    if (unitId) {
      members = await Member.find({ unitId }).populate(
        "unitId",
        "unitName username unitType"
      );
    }

    // ✅ Filter by Male/Female unitType
    else if (unitType) {
      const units = await Unit.find({ unitType }).select("_id");
      const unitIds = units.map((u) => u._id);

      members = await Member.find({ unitId: { $in: unitIds } }).populate(
        "unitId",
        "unitName username unitType"
      );
    }

    // ✅ No filter = All members
    else {
      members = await Member.find().populate(
        "unitId",
        "unitName username unitType"
      );
    }

    const data = members.map((m) => ({
      UnitName: m.unitId?.unitName || "",
      UnitType: m.unitId?.unitType || "",
      UnitUsername: m.unitId?.username || "",
      Name: m.name,
      Mobile: m.mobile,
      Status: m.status,
      BM: m.bm,
      CreatedAt: m.createdAt,
    }));

    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment("members_report.csv");
    return res.send(csv);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
