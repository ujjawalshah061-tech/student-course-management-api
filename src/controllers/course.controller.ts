import { Request, Response } from "express";
import { courseservice } from "../services/course.service";

export class CourseController {

  static async createCourse(req: Request, res: Response) {

    try {

      const result = await courseservice.createCourse(req.body);

      return res.status(201).json({
        success: true,
        message: "Course created successfully",
        data: result,
      });

    } catch (error) {

      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });

    }

  }

  static async getAllCourses(req: Request, res: Response) {
  try {
    const result = await courseservice.getAllCourses();

    return res.status(200).json({
      success: true,
      message: "Courses fetched successfully",
      data: result,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

static async getCourseById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const result = await courseservice.getCourseById(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course fetched successfully",
      data: result,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

static async updateCourse(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const result = await courseservice.updateCourse(id, req.body);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: result,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
}

static async deleteCourse(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const result = await courseservice.deleteCourse(id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Course deleted successfully",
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