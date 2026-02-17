import { Module } from '@nestjs/common';
import { AlumnoCursoService } from './alumno-curso.service';
import { AlumnoCursoController } from './alumno-curso.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlumnoCurso } from './entities/alumno-curso.entity';

@Module({
  controllers: [AlumnoCursoController],
  providers: [AlumnoCursoService],
  imports: [TypeOrmModule.forFeature([AlumnoCurso])]
})
export class AlumnoCursoModule {}
