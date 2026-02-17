import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlumnoModule } from './alumno/alumno.module';
import { CursoModule } from './curso/curso.module';
import { AlumnoCursoModule } from './alumno-curso/alumno-curso.module';

@Module({
  imports: [ConfigModule.forRoot(), TypeOrmModule.forRoot({
    type: 'mssql',
      host: process.env.dbhost,
      port: parseInt( process.env.dbport!),
      username:  process.env.dbuser,
      password:  process.env.dbpassword,
      database:  process.env.dbname,
      synchronize: true,
      autoLoadEntities: true,
      options:{
        encrypt: false,
        trustServerCertificate: true
      }
  }), AlumnoModule, CursoModule, AlumnoCursoModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
