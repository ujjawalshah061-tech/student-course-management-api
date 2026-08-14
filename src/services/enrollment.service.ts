import { AppDataSource } from "../config/data-source";
import { Enrollment } from "../models/Enrollment";
import { Course } from "../models/Course";
import { Student } from "../models/Student";

const enrollmentRepository = AppDataSource.getRepository(Enrollment);

const studentRepository = AppDataSource.getRepository(Student);

const courseRepository = AppDataSource.getRepository(Course);

export class EnrollmentService {

  static async createEnrollment(
    enrollmentData: Partial<Enrollment>
  ) {
    const student = await studentRepository.findOneBy({
      id: enrollmentData.studentId,
    });

    if (!student) {
      throw new Error("Student not found");
    }

    const course = await courseRepository.findOneBy({
      id: enrollmentData.courseId,
    });

    if (!course) {
      throw new Error("Course not found");
    }

    const enrollment =
      enrollmentRepository.create(enrollmentData);

    return await enrollmentRepository.save(enrollment);
  }

  static async getAllEnrollments() {
    return await enrollmentRepository.find();
  }

  static async getEnrollmentById(id: number) {
    return await enrollmentRepository.findOneBy({ id });
  }

  static async updateEnrollment(
    id: number,
    enrollmentData: Partial<Enrollment>
  ) {
    await enrollmentRepository.update(id, enrollmentData);

    return await enrollmentRepository.findOneBy({ id });
  }

  static async deleteEnrollment(id: number) {
    const enrollment = await enrollmentRepository.findOneBy({ id });

    if (!enrollment) {
      return null;
    }

    await enrollmentRepository.remove(enrollment);

    return enrollment;
  }

}