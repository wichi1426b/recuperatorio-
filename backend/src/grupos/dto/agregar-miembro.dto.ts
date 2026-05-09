import { IsNotEmpty, IsString } from 'class-validator';

export class AgregarMiembroDto {
  @IsNotEmpty({ message: 'El ID del usuario es requerido' })
  @IsString({ message: 'El ID debe ser texto' })
  usuarioId!: string;
}