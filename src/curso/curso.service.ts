import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Curso } from './entities/curso.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CursoService {
  constructor(
    @InjectRepository(Curso)
    private readonly cursoRepository: Repository<Curso>
  ){}
  async create(createCursoDto: CreateCursoDto) {
    const curso = this.cursoRepository.create(createCursoDto)
    return await this.cursoRepository.save(curso)
  }

  async findAll() {
    const curso = this.cursoRepository.find()
    return curso; 
  }

  async findOne(id: number) {
    const curso = await this.cursoRepository.findOneBy({id})
    if (!curso) {
      throw new NotFoundException('Registro no encontrado');
    }
    return curso;
  }

  async update(id: number, updateCursoDto: UpdateCursoDto) {
      const curso = await this.cursoRepository.preload({
        id,
        ...updateCursoDto
      });
      if (!curso) {
         throw new NotFoundException('No se encontro el registro|')
      }
      return await this.cursoRepository.save(curso);
    }

  async remove(id: number) {
    const curso = await this.cursoRepository.delete(id)
    if (curso.affected === 0) {
      throw new NotFoundException('No se encontro el registro')
    }
    return {message: 'Registro eliminado'}
  }
}
