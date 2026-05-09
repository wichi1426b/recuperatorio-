import { Usuario } from './usuario.modelo';

export interface Pago {
  id: string;
  rondaId: string;
  usuarioId: string;
  monto: number;
  fechaPago: Date;
  estado: string;
  observacion?: string;
  usuario?: Usuario;
}

export interface Ronda {
  id: string;
  grupoId: string;
  numeroRonda: number;
  ganadorId?: string;
  monto: number;
  estado: string;
  fechaProgramada: Date;
  fechaCompletada?: Date;
  fechaCreacion: Date;
  ganador?: Usuario;
  pagos?: Pago[];
}

export interface RespuestaRonda {
  exito: boolean;
  mensaje: string;
  data: Ronda;
  timestamp: string;
}