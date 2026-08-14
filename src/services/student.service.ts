import { AppDataSource } from "../config/data-source";
import { Student } from "../models/Student";

const studentRepository = AppDataSource.getRepository(Student);

export class studentservice {

    static async createStudent(studentData: Partial<Student>) {

        const student = studentRepository.create(studentData);

        return await studentRepository.save(student);
    }

    static async getAllStudents() {

        return await studentRepository.find();
    }


    static async getStudentById(id: number) {

    return await studentRepository.findOneBy({
        id: id
    });

    }

    static async updateStudent(id: number, studentData: Partial<Student>) {

    await studentRepository.update(id, studentData);

    return await studentRepository.findOneBy({
        id: id
    });

}

static async deleteStudent(id: number) {

    const result = await studentRepository.delete(id);

    return result;
}


}