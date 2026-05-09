import { Expose, Type } from 'class-transformer';

export class MiembroInfoDto {
  id!: string;
  nombre!: string;
  email!: string;
  fechaIngreso!: Date;
}

export class RondaInfoDto {
  id!: string;
  numeroRonda!: number;
  estado!: string;
  monto!: number;
}

export class RespuestaGrupoDto {
  id!: string;
  nombre!: string;
  descripcion!: string;
  montoPorRonda!: number;
  totalRondas!: number;
  rondasCompletadas!: number;
  estado!: string;
  fechaCreacion!: Date;
  miembros!: MiembroInfoDto[];
  rondas!: RondaInfoDto[];

  constructor(partial: Partial<RespuestaGrupoDto>) {
    Object.assign(this, partial);
  }
}