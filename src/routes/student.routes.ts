import { Router } from "express";
import { StudentController } from "../controllers/student.controller";

const router = Router();

router.post("/students", StudentController.createStudent);
router.get("/students", StudentController.getAllStudents);
router.get("/students/:id", StudentController.getStudentById);
router.put("/students/:id", StudentController.updateStudent);

export default router;