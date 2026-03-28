const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    cuisine: {
      type: String,
      required: true,
    },
    subCuisine: {
      type: String,
      required: true,
    },
    kitchenName: {
      type: String,
      required: true,
    },
    location: String,
    price: String,
    days: String,

    status: {
      type: String,
      default: "Booked",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
