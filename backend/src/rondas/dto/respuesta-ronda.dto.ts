import { Expose, Type } from 'class-transformer';

class PagoInfoDto {
  @Expose()
  id!: string;

  @Expose()
  monto!: number;

  @Expose()
  estado!: string;

  @Expose()
  fechaPago!: Date;

  @Expose()
  usuarioNombre!: string;
}

export class RespuestaRondaDto {
  @Expose()
  id!: string;

  @Expose()
  numeroRonda!: number;

  @Expose()
  monto!: number;

  @Expose()
  estado!: string;

  @Expose()
  fechaProgramada!: Date;

  @Expose()
  fechaCompletada!: Date;

  @Expose()
  ganadorNombre!: string;

  @Expose()
  @Type(() => PagoInfoDto)
  pagos!: PagoInfoDto[];

  constructor(partial: Partial<RespuestaRondaDto>) {
    Object.assign(this, partial);
  }
}