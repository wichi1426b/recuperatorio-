import { Expose } from 'class-transformer';

export class RespuestaDeudaDto {
  @Expose()
  id!: string;

  @Expose()
  monto!: number;

  @Expose()
  descripcion!: string;

  @Expose()
  estado!: string;

  @Expose()
  fechaCreacion!: Date;

  @Expose()
  usuarioNombre!: string;

  @Expose()
  grupoNombre!: string;

  @Expose()
  rondaNumero!: number;

  constructor(partial: Partial<RespuestaDeudaDto>) {
    Object.assign(this, partial);
  }
}