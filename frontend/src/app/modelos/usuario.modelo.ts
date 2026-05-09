export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  direccion?: string;
  estado: string;
  fechaCreacion: Date;
  fechaActualizacion?: Date;
}

export interface RespuestaUsuarios {
  exito: boolean;
  mensaje: string;
  data: Usuario[];
  total: number;
  timestamp: string;
}

export interface RespuestaUsuario {
  exito: boolean;
  mensaje: string;
  data: Usuario;
  timestamp: string;
}