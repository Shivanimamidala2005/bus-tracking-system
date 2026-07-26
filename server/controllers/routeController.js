const Route = require("../models/Route");

// Add Route
const addRoute = async (req, res) => {
  try {
    const route = await Route.create(req.body);

    res.status(201).json({
      success: true,
      route,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Routes
const getRoutes = async (req, res) => {
  try {
    const routes = await Route.find();

    res.status(200).json({
      success: true,
      count: routes.length,
      routes,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Route by ID
const getRouteById = async (req, res) => {
  try {
    const route = await Route.findById(req.params.id);

    if (!route) {
      return res.status(404).json({
        message: "Route not found",
      });
    }

    res.json({
      success: true,
      route,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Route
const updateRoute = async (req, res) => {
  try {
    const route = await Route.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!route) {
      return res.status(404).json({
        message: "Route not found",
      });
    }

    res.json({
      success: true,
      route,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Route
const deleteRoute = async (req, res) => {
  try {
    const route = await Route.findById(req.params.id);

    if (!route) {
      return res.status(404).json({
        message: "Route not found",
      });
    }

    await route.deleteOne();

    res.json({
      success: true,
      message: "Route deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addRoute,
  getRoutes,
  getRouteById,
  updateRoute,
  deleteRoute,
};
