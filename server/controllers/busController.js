const Bus = require("../models/Bus");

// Add Bus
const addBus = async (req, res) => {
  try {
    const bus = await Bus.create(req.body);

    res.status(201).json({
      success: true,
      bus,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Buses
const getBuses = async (req, res) => {
  try {
    const buses = await Bus.find();

    res.json({
      success: true,
      count: buses.length,
      buses,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single Bus
const getBusById = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    res.json({
      success: true,
      bus,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Bus
const updateBus = async (req, res) => {
  try {
    const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    res.json({
      success: true,
      bus,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Bus
const deleteBus = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    await bus.deleteOne();

    res.json({
      success: true,
      message: "Bus deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Update Bus Live Location
const updateBusLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    const bus = await Bus.findByIdAndUpdate(
      req.params.id,
      {
        currentLocation: {
          latitude,
          longitude,
        },
      },
      {
        new: true,
      },
    );

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    res.json({
      success: true,
      message: "Bus location updated successfully",
      bus,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
// Get Bus Live Location
const getBusLocation = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id);

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    res.json({
      success: true,
      busNumber: bus.busNumber,
      currentLocation: bus.currentLocation,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addBus,
  getBuses,
  getBusById,
  getBusLocation,
  updateBus,
  deleteBus,
  updateBusLocation,
};
