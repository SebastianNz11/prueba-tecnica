import { IsNumber, IsString, MinLength } from "class-validator";

export class CreateCursoDto {
    @IsString()
    @MinLength(3)
    nombreCurso!: string
    @IsNumber()
    curso!: number
    @IsNumber()
    alumno!: number
}
