const mongoose = require("mongoose");

const inquiry_schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    company: { type: String, default: "", trim: true },
    role: { type: String, default: "", trim: true },
    plan_type: { type: String, default: "", trim: true },
    services_requested: { type: [String], default: [] },
    message: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquiry_schema);
