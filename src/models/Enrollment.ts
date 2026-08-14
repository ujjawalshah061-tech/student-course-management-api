import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity()
export class Enrollment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  studentId!: number;

  @Column({ type: "int" })
  courseId!: number;

  @CreateDateColumn()
  enrolledAt!: Date;
}