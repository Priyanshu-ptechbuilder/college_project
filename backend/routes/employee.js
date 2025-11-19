import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  addEmployee,
  upload,
  getEmployees,
  getEmployee,
  updateEmployee,
  fetchEmployeesByDepId,
} from "../controllers/employeeController.js";

const router = express.Router();

// router.get('/', authMiddleware, getEmployees)
router.get("/", authMiddleware, (req, res, next) => {
  console.log("🔔 GET /api/employee hit — user:", req.user?.id);
  return getEmployees(req, res, next);
});
router.post("/add", authMiddleware, upload.single("image"), addEmployee);
router.get("/:id", authMiddleware, getEmployee);
router.put("/:id", authMiddleware, updateEmployee);
router.get("/department/:id", authMiddleware, fetchEmployeesByDepId);

export default router;
