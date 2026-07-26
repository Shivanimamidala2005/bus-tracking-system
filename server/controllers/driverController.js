const Driver = require("../models/Driver");

// Add Driver
const addDriver = async (req, res) => {
  try {
    const driver = await Driver.create(req.body);

    res.status(201).json({
      success: true,
      driver,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Drivers
const getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find().populate("bus").populate("route");

    res.status(200).json({
      success: true,
      count: drivers.length,
      drivers,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Assign Bus and Route to Driver
const assignBusAndRoute = async (req, res) => {
  try {
    const { bus, route } = req.body;

    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      {
        bus,
        route,
      },
      {
        new: true,
      },
    )
      .populate("bus")
      .populate("route");

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found",
      });
    }

    res.json({
      success: true,
      driver,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addDriver,
  getDrivers,
  assignBusAndRoute,
};
