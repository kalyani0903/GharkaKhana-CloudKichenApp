const express = require("express");
const Booking = require("../models/Booking");

const router = express.Router();

// CREATE BOOKING
router.post("/book", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();

    res.status(201).json({
      message: "Kitchen booked successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
