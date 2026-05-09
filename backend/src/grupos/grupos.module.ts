import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GruposController } from './grupos.controller';
import { GruposService } from './grupos.service';
import { Grupo } from '../entidades/grupo.entity';
import { MiembroGrupo } from '../entidades/miembro-grupo.entity';
import { Ronda } from '../entidades/ronda.entity';
import { Usuario } from '../entidades/usuario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Grupo, MiembroGrupo, Ronda, Usuario])],
  controllers: [GruposController],
  providers: [GruposService],
  exports: [GruposService],
})
export class GruposModule {}