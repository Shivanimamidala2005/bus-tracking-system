const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// Accessible to all logged-in users
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Profile Access Successful",
    user: req.user,
  });
});

// Only Admin
router.get("/admin", protect, authorizeRoles("admin"), (req, res) => {
  res.json({
    message: "Welcome Admin",
  });
});

// Only Driver
router.get("/driver", protect, authorizeRoles("driver"), (req, res) => {
  res.json({
    message: "Welcome Driver",
  });
});

// Only Student
router.get("/student", protect, authorizeRoles("student"), (req, res) => {
  res.json({
    message: "Welcome Student",
  });
});

module.exports = router;
