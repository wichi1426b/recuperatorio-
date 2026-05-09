import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RondasController } from './rondas.controller';
import { RondasService } from './rondas.service';
import { Ronda } from '../entidades/ronda.entity';
import { Pago } from '../entidades/pago.entity';
import { Deuda } from '../entidades/deuda.entity';
import { MiembroGrupo } from '../entidades/miembro-grupo.entity';
import { Grupo } from '../entidades/grupo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ronda, Pago, Deuda, MiembroGrupo, Grupo])],
  controllers: [RondasController],
  providers: [RondasService],
  exports: [RondasService],
})
export class RondasModule {}