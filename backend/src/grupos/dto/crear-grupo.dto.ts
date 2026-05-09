import { IsNotEmpty, IsOptional, IsString, IsNumber, Min, Max, IsPositive, MinLength, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CrearGrupoDto {
  @IsNotEmpty({ message: 'El nombre del grupo es requerido' })
  @IsString({ message: 'El nombre debe ser texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  nombre!: string;

  @IsOptional()
  @IsString({ message: 'La descripción debe ser texto' })
  descripcion?: string;

  @IsNotEmpty({ message: 'El monto por ronda es requerido' })
  @IsNumber({}, { message: 'El monto debe ser un número' })
  @IsPositive({ message: 'El monto debe ser positivo' })
  @Min(1, { message: 'El monto mínimo es 1' })
  @Type(() => Number)
  montoPorRonda!: number;

  @IsNotEmpty({ message: 'El total de rondas es requerido' })
  @IsNumber({}, { message: 'El total de rondas debe ser un número' })
  @IsPositive({ message: 'El total de rondas debe ser positivo' })
  @Min(1, { message: 'El mínimo de rondas es 1' })
  @Max(52, { message: 'El máximo de rondas es 52 (1 año)' })
  @Type(() => Number)
  totalRondas!: number;
}