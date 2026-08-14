import { Request, Response } from "express";
import { studentservice } from "../services/student.service";

export class StudentController {

  static async createStudent(req: Request, res: Response) {

    try {

      const result = await studentservice.createStudent(req.body);

      return res.status(201).json({
        success: true,
        message: "Student created successfully",
        data: result,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });

    }

  }

  static async getAllStudents(req: Request, res: Response) {

    try {

      const result = await studentservice.getAllStudents();

      return res.status(200).json({
        success: true,
        message: "Students fetched successfully",
        data: result,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });

    }

  }

  static async getStudentById(req: Request, res: Response) {

    try {

      const id = Number(req.params.id);

      const result = await studentservice.getStudentById(id);

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Student not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Student fetched successfully",
        data: result,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });

    }

  }

  static async updateStudent(req: Request, res: Response) {

  try {

    const id = Number(req.params.id);

    const result = await studentservice.updateStudent(id, req.body);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: result,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }

}
static async deleteStudent(req: Request, res: Response) {

  try {

    const id = Number(req.params.id);

    const result = await studentservice.deleteStudent(id);

    if (result.affected === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });

  }

}

}