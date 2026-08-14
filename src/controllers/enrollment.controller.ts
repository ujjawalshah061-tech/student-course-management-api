import { Request, Response } from "express";
import { EnrollmentService } from "../services/enrollment.service";

export class EnrollmentController {

  static async createEnrollment(req: Request, res: Response) {
    try {
      const result = await EnrollmentService.createEnrollment(req.body);

      return res.status(201).json({
        success: true,
        message: "Enrollment created successfully",
        data: result,
      });

    } catch (error: any) {

      if (error.message === "Student not found") {
        return res.status(404).json({
          success: false,
          message: "Student not found",
        });
      }

      if (error.message === "Course not found") {
        return res.status(404).json({
          success: false,
          message: "Course not found",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  static async getAllEnrollments(req: Request, res: Response) {
    try {
      const result = await EnrollmentService.getAllEnrollments();

      return res.status(200).json({
        success: true,
        message: "Enrollments fetched successfully",
        data: result,
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  static async getEnrollmentById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const result = await EnrollmentService.getEnrollmentById(id);

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Enrollment not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Enrollment fetched successfully",
        data: result,
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  static async updateEnrollment(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const result = await EnrollmentService.updateEnrollment(
        id,
        req.body
      );

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Enrollment not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Enrollment updated successfully",
        data: result,
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

  static async deleteEnrollment(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      const result = await EnrollmentService.deleteEnrollment(id);

      if (!result) {
        return res.status(404).json({
          success: false,
          message: "Enrollment not found",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Enrollment deleted successfully",
        data: result,
      });

    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }

}