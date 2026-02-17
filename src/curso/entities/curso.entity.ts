import { AlumnoCurso } from "src/alumno-curso/entities/alumno-curso.entity";
import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Curso {
    @PrimaryGeneratedColumn()
    id!: number
    @Column()
    nombreCurso!: string
    @OneToOne(() => AlumnoCurso, (alumnoCurso) => alumnoCurso.curso)
    alumnoCurso!: AlumnoCurso[]
}
