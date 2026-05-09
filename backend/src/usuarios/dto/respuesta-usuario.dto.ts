import { Expose } from 'class-transformer';

export class RespuestaUsuarioDto {
  @Expose()
  id!: string;

  @Expose()
  nombre!: string;

  @Expose()
  email!: string;

  @Expose()
  telefono!: string;

  @Expose()
  direccion!: string;

  @Expose()
  estado!: string;

  @Expose()
  fechaCreacion!: Date;

  constructor(partial: Partial<RespuestaUsuarioDto>) {
    Object.assign(this, partial);
  }
}