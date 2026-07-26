const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  addRoute,
  getRoutes,
  getRouteById,
  updateRoute,
  deleteRoute,
} = require("../controllers/routeController");
// Only Admin can add a route
router.post("/", protect, authorizeRoles("admin"), addRoute);

// Any logged-in user can view routes
router.get("/", protect, getRoutes);

// Get Route by ID
router.get("/:id", protect, getRouteById);

// Update Route (Admin only)
router.put("/:id", protect, authorizeRoles("admin"), updateRoute);

// Delete Route (Admin only)
router.delete("/:id", protect, authorizeRoles("admin"), deleteRoute);

module.exports = router;
