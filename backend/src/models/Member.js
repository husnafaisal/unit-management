const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    unitId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Unit",
      required: true,
    },
    name: { type: String, required: true },
    mobile: { type: String, required: true },
    status: {
      type: String,
      enum: ["RUKUN", "KARKOON", "ACTIVE", "ASSOCIATIVE"],
      required: true,
    },
    bm: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Member", memberSchema);
