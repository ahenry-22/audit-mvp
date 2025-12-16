const express = require("express");
const router = express.Router();
const Inquiry = require("../models/Inquiry");

router.get("/", (req, res) => {
  res.render("contact");
});

router.post("/submit", async (req, res) => {
  try {
    const { name, email, company, role, plan_type, message } = req.body;
    let services_requested = req.body.services_requested;
    if (typeof services_requested === "string") {
      services_requested = [services_requested];
    }
    if (!name || !email || !message) {
      return res.redirect("error");
    }
    await Inquiry.create({
      name,
      email,
      company,
      role,
      plan_type,
      services_requested,
      message,
    });
    return res.redirect("thanks");
  } catch (e) {
    return res.redirect("error");
  }
});

router.get("/thanks", (req, res) => {
  res.render("thanks");
});

module.exports = router;
