const mongoose = require("mongoose");

const unitSchema = new mongoose.Schema(
  {
    unitName: { type: String, required: true },

    // ✅ NEW FIELD
    unitType: {
      type: String,
      enum: ["MALE", "FEMALE"],
      required: true,
    },

    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Unit", unitSchema);
