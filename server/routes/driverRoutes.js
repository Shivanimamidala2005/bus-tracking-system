const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  addDriver,
  getDrivers,
  assignBusAndRoute,
} = require("../controllers/driverController");

// Only Admin can add a driver
router.post("/", protect, authorizeRoles("admin"), addDriver);

// All logged-in users can view drivers
router.get("/", protect, getDrivers);
// Assign Bus and Route to Driver (Admin only)
router.put("/:id/assign", protect, authorizeRoles("admin"), assignBusAndRoute);

module.exports = router;
