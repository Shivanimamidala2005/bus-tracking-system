const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const {
  addBus,
  getBuses,
  getBusById,
  updateBus,
  deleteBus,
  updateBusLocation,
  getBusLocation,
} = require("../controllers/busController");

// Only Admin can add a bus
router.post("/", protect, authorizeRoles("admin"), addBus);

// All logged-in users can view buses
router.get("/", protect, getBuses);

// Get Bus by ID
router.get("/:id", protect, getBusById);

// Update Bus (Admin only)
router.put("/:id", protect, authorizeRoles("admin"), updateBus);

// Delete Bus (Admin only)
router.delete("/:id", protect, authorizeRoles("admin"), deleteBus);
// Update Bus Live Location
router.put(
  "/:id/location",
  protect,
  authorizeRoles("driver", "admin"),
  updateBusLocation,
);
// Get Live Location of a Bus
router.get("/:id/location", protect, getBusLocation);

module.exports = router;
