import { Alumno } from "src/alumno/entities/alumno.entity";
import { Curso } from "src/curso/entities/curso.entity";
import { Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity()
export class AlumnoCurso {
    @PrimaryGeneratedColumn()
    id!: number
    @ManyToOne(() => Curso, (curso) => curso.alumnoCurso, {cascade: true})
    curso!: Curso

    @ManyToOne(() => Alumno, (alumno) => alumno.alumno, {cascade: true})
    alumno!: Alumno
}
