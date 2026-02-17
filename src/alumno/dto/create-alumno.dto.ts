import { IsString, MinLength, minLength } from "class-validator";

export class CreateAlumnoDto {
    @IsString()
    @MinLength(3)
    nombre!: string
    @IsString()
    @MinLength(3)
    apellido!: string
    @IsString()
    @MinLength(3)
    nivel!: string
    @IsString()
    @MinLength(3)
    seccion!: string
}
