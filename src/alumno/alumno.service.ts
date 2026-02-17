import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlumnoDto } from './dto/create-alumno.dto';
import { UpdateAlumnoDto } from './dto/update-alumno.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Alumno } from './entities/alumno.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AlumnoService {
  constructor(
    @InjectRepository(Alumno)
    private readonly alumnoRepository: Repository<Alumno>
  ){}
  async create(createAlumnoDto: CreateAlumnoDto) {
    const alumno = this.alumnoRepository.create(createAlumnoDto)
    return await this.alumnoRepository.save(alumno);
  }

  async findAll() {
    const alumnos = await this.alumnoRepository.find()
    return alumnos;
  }

  async findOne(id: number) {
    const alumno = await this.alumnoRepository.findOneBy({id})
    if (!alumno) {
       throw new NotFoundException('No se encontro el registro|')
    }
    return alumno;
  }

  async update(id: number, updateAlumnoDto: UpdateAlumnoDto) {
    const alumno = await this.alumnoRepository.preload({
      id,
      ...updateAlumnoDto
    });
    if (!alumno) {
       throw new NotFoundException('No se encontro el registro|')
    }
    return await this.alumnoRepository.save(alumno);
  }

  async remove(id: number) {
    const alumno = await this.alumnoRepository.delete(id)
    if (alumno.affected === 0) {
       throw new NotFoundException('No se encontro el registro')
   }
   return {message: 'Registro eliminado'}
  }
}
