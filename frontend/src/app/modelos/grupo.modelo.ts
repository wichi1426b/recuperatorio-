import { Usuario } from './usuario.modelo';
import { Ronda } from './ronda.modelo';

export interface MiembroGrupo {
  id: string;
  usuarioId: string;
  grupoId: string;
  usuario: Usuario;
  fechaIngreso: Date;
  estado: string;

  // atajos para que los templates puedan acceder fácilmente
  nombre?: string;
  email?: string;
  telefono?: string;
}


export interface Grupo {
  id: string;
  nombre: string;
  descripcion?: string;
  montoPorRonda: number;
  totalRondas: number;
  rondasCompletadas: number;
  estado: string;
  fechaCreacion: Date;
  fechaActualizacion?: Date;
  miembros: MiembroGrupo[];
  rondas: Ronda[];
}

export interface RespuestaGrupos {
  exito: boolean;
  mensaje: string;
  data: Grupo[];
  total: number;
  timestamp: string;
}

export interface RespuestaGrupo {
  exito: boolean;
  mensaje: string;
  data: Grupo;
  timestamp: string;
}