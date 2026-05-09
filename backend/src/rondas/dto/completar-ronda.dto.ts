import { IsNotEmpty, IsString } from 'class-validator';

export class CompletarRondaDto {
  @IsNotEmpty({ message: 'El ID del ganador es requerido' })
  @IsString({ message: 'El ID del ganador debe ser texto' })
  ganadorId!: string;
}