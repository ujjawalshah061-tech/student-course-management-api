import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Course {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  title!: string;

  @Column({ type: "varchar", length: 500 })
  description!: string;

  @Column({ type: "varchar", length: 100 })
  duration!: string;

}