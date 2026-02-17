import { PartialType } from '@nestjs/mapped-types';
import { CreateAlumnoCursoDto } from './create-alumno-curso.dto';

export class UpdateAlumnoCursoDto extends PartialType(CreateAlumnoCursoDto) {}
