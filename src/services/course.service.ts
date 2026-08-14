import { AppDataSource } from "../config/data-source";
import { Course } from "../models/Course";

const courseRepository = AppDataSource.getRepository(Course);

export class courseservice {

    static async createCourse(courseData: Partial<Course>) {

        const course = courseRepository.create(courseData);

        return await courseRepository.save(course);
    }

    static async getAllCourses() {
  return await courseRepository.find();
}

static async getCourseById(id: number) {
  return await courseRepository.findOneBy({ id });
}

static async updateCourse(id: number, courseData: Partial<Course>) {
  await courseRepository.update(id, courseData);

  return await courseRepository.findOneBy({ id });
}

static async deleteCourse(id: number) {
  const course = await courseRepository.findOneBy({ id });

  if (!course) {
    return null;
  }

  await courseRepository.remove(course);

  return course;
}

}

