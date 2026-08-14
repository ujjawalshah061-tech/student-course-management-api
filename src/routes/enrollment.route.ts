import { Router } from "express";
import { EnrollmentController } from "../controllers/enrollment.controller";

const router = Router();

router.post("/enrollments", EnrollmentController.createEnrollment);
router.get("/enrollments", EnrollmentController.getAllEnrollments);
router.get("/enrollments/:id", EnrollmentController.getEnrollmentById);
router.put("/enrollments/:id", EnrollmentController.updateEnrollment);
router.delete("/enrollments/:id", EnrollmentController.deleteEnrollment);

export default router;