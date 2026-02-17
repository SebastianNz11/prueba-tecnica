import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAlumnoCursoDto } from './dto/create-alumno-curso.dto';
import { UpdateAlumnoCursoDto } from './dto/update-alumno-curso.dto';
import { Repository } from 'typeorm';
import { AlumnoCurso } from './entities/alumno-curso.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AlumnoCursoService {
  constructor(
    @InjectRepository(AlumnoCurso)
    private readonly acRepository: Repository<AlumnoCurso>
  ){}
  async create(createAlumnoCursoDto: CreateAlumnoCursoDto) {
    const ac = this.acRepository.create(createAlumnoCursoDto)
    return await this.acRepository.save(ac)
  }

  async findAll() {
    const ac = await this.acRepository.find({
      relations: {
        alumno: true, 
        curso: true
      }
    });
    return ac;
  }

  async findOne(id: number) {
    const ac = await this.acRepository.findOneBy({id})
    if (!ac) {
           throw new NotFoundException('No se encontro el registro')
    }
    return ac;
  }

  async update(id: number, updateAlumnoCursoDto: UpdateAlumnoCursoDto) {
    const ac = await this.acRepository.preload({
      id,
      ...updateAlumnoCursoDto
    })
    if (!ac) {
       throw new NotFoundException('No se encontro el registro')
    }
    return await this.acRepository.save(ac)
  }

  async remove(id: number) {
    const ac = await this.acRepository.delete(id)
    if (ac.affected === 0) {
      throw new NotFoundException('No se encontro el registro')
    }
    return {message: 'Registro eliminado con exito'}
  }
}
