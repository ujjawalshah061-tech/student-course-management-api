import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Student {

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255 })
  name!: string;

  @Column({ type: "varchar", unique: true, length: 255 })
  email!: string;

  @Column({ type: "varchar", unique: true, length: 20 })
  phone!: string;

  @Column({ type: "int" })
  age!: number;
}