import { IsOptional, IsString, IsNumber, Min, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

export class PagarDeudaDto {
  @IsOptional()
  @IsNumber({}, { message: 'El monto debe ser un número' })
  @IsPositive({ message: 'El monto debe ser positivo' })
  @Min(0.01, { message: 'El monto mínimo es 0.01' })
  @Type(() => Number)
  monto?: number;

  @IsOptional()
  @IsString({ message: 'La observación debe ser texto' })
  observacion?: string;
}