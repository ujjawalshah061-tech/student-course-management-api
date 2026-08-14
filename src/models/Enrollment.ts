import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Enrollment {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  studentId!: number;

  @Column({ type: "int" })
  courseId!: number;

  @Column({ type: "datetime" })
  enrolledAt!: Date;

}