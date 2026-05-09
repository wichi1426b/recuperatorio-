import { Usuario } from './usuario.modelo';
import { Grupo } from './grupo.modelo';
import { Ronda } from './ronda.modelo';

export interface Deuda {
  id: string;
  usuarioId: string;
  grupoId: string;
  rondaId: string;
  monto: number;
  descripcion: string;
  estado: string;
  fechaCreacion: Date;
  fechaPago?: Date;
  usuario?: Usuario;
  grupo?: Grupo;
  ronda?: Ronda;
}

export interface RespuestaDeudas {
  exito: boolean;
  mensaje: string;
  data: Deuda[];
  total: number;
  timestamp: string;
}