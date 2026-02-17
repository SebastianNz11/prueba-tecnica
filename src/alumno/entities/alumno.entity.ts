import { AlumnoCurso } from "src/alumno-curso/entities/alumno-curso.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Alumno {
    @PrimaryGeneratedColumn()
    id!: number
    @Column()
    nombre!: string
    @Column()
    apellido!: string
    @Column()
    nivel!: string
    @Column()
    seccion!: string

    @OneToMany(() => AlumnoCurso, (alumnoCurso) => alumnoCurso.alumno)
    cursos!: AlumnoCurso[]
    @OneToMany(() => AlumnoCurso, (alumno) => alumno.alumno)
    alumno!: AlumnoCurso[]
}
