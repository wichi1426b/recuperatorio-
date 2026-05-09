import { Injectable, signal } from '@angular/core';

export interface Notificacion {
  id: number;
  mensaje: string;
  tipo: 'exito' | 'error' | 'advertencia' | 'info';
  duracion?: number;
}

@Injectable({ providedIn: 'root' })
export class NotificacionService {
  private notificacionesSignal = signal<Notificacion[]>([]);
  private contadorId = 0;
  
  readonly notificaciones = this.notificacionesSignal.asReadonly();

  mostrarExito(mensaje: string, duracion: number = 3000): void {
    this.mostrar({ mensaje, tipo: 'exito', duracion });
  }

  mostrarError(mensaje: string, duracion: number = 5000): void {
    this.mostrar({ mensaje, tipo: 'error', duracion });
  }

  mostrarAdvertencia(mensaje: string, duracion: number = 4000): void {
    this.mostrar({ mensaje, tipo: 'advertencia', duracion });
  }

  mostrarInfo(mensaje: string, duracion: number = 3000): void {
    this.mostrar({ mensaje, tipo: 'info', duracion });
  }

  private mostrar(notificacion: Omit<Notificacion, 'id'>): void {
    const id = this.contadorId++;
    const nuevaNotificacion: Notificacion = { ...notificacion, id };
    
    this.notificacionesSignal.update(lista => [...lista, nuevaNotificacion]);
    
    if (notificacion.duracion && notificacion.duracion > 0) {
      setTimeout(() => this.cerrar(id), notificacion.duracion);
    }
  }

  cerrar(id: number): void {
    this.notificacionesSignal.update(lista => lista.filter(n => n.id !== id));
  }
}