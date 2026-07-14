const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  addEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees,
} = require("../controllers/employeeController");

// Create Employee (Admin Only)
router.post(
  "/",
  verifyToken,
  authorizeRoles("Admin"),
  addEmployee
);

// Get All Employees (Admin Only)
router.get(
  "/",
  verifyToken,
  authorizeRoles("Admin"),
  getAllEmployees
);

// Search Employees (Admin Only)
// IMPORTANT: Keep this above "/:id"
router.get(
  "/search",
  verifyToken,
  authorizeRoles("Admin"),
  searchEmployees
);

// Get Employee By ID (Admin Only)
router.get(
  "/:id",
  verifyToken,
  authorizeRoles("Admin"),
  getEmployeeById
);

// Update Employee (Admin Only)
router.put(
  "/:id",
  verifyToken,
  authorizeRoles("Admin"),
  updateEmployee
);

// Delete Employee (Admin Only)
router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("Admin"),
  deleteEmployee
);

module.exports = router;