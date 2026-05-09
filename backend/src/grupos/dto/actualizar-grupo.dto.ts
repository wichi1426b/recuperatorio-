import { PartialType } from '@nestjs/mapped-types';
import { CrearGrupoDto } from './crear-grupo.dto';
import { IsOptional, IsString, IsIn } from 'class-validator';

export class ActualizarGrupoDto extends PartialType(CrearGrupoDto) {
  @IsOptional()
  @IsString()
  @IsIn(['activo', 'inactivo', 'finalizado'], { message: 'Estado no válido' })
  estado?: string;
}