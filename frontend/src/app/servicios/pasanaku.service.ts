import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Usuario, Grupo, Deuda, Ronda } from '../modelos/index';

@Injectable({ providedIn: 'root' })
export class PasanakuService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api';

  // Estados con signals
  private usuariosSignal = signal<Usuario[]>([]);
  private gruposSignal = signal<Grupo[]>([]);
  private deudasSignal = signal<Deuda[]>([]);
  private grupoSeleccionadoSignal = signal<Grupo | null>(null);
  private cargandoSignal = signal(false);
  private errorSignal = signal<string | null>(null);

  readonly usuarios = this.usuariosSignal.asReadonly();
  readonly grupos = this.gruposSignal.asReadonly();
  readonly deudas = this.deudasSignal.asReadonly();
  readonly grupoSeleccionado = this.grupoSeleccionadoSignal.asReadonly();
  readonly cargando = this.cargandoSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  readonly totalUsuarios = computed(() => this.usuariosSignal().length);
  readonly totalGrupos = computed(() => this.gruposSignal().length);
  readonly totalDeudas = computed(() => this.deudasSignal().length);
  readonly totalMontoDeudas = computed(() => 
    this.deudasSignal().reduce((sum, deuda) => sum + deuda.monto, 0)
  );

  cargarUsuarios(): void {
    this.cargandoSignal.set(true);
    this.http.get<any>(`${this.apiUrl}/usuarios`).subscribe({
      next: (respuesta) => {
        this.usuariosSignal.set(respuesta.data || respuesta);
        this.cargandoSignal.set(false);
      },
      error: (error) => {
        this.errorSignal.set('Error al cargar usuarios');
        this.cargandoSignal.set(false);
      }
    });
  }

  crearUsuario(usuario: Partial<Usuario>): Promise<any> {
    return this.http.post(`${this.apiUrl}/usuarios`, usuario).toPromise();
  }

  actualizarUsuario(id: string, usuario: Partial<Usuario>): Promise<any> {
    return this.http.put(`${this.apiUrl}/usuarios/${id}`, usuario).toPromise();
  }

  eliminarUsuario(id: string): Promise<any> {
    return this.http.delete(`${this.apiUrl}/usuarios/${id}`).toPromise();
  }
  cargarGrupos(): void {
    this.cargandoSignal.set(true);
    this.http.get<any>(`${this.apiUrl}/grupos`).subscribe({
      next: (respuesta) => {
        this.gruposSignal.set(respuesta.data || respuesta);
        this.cargandoSignal.set(false);
      },
      error: (error) => {
        this.errorSignal.set('Error al cargar grupos');
        this.cargandoSignal.set(false);
      }
    });
  }

  cargarGrupoPorId(id: string): void {
    this.cargandoSignal.set(true);
    this.http.get<any>(`${this.apiUrl}/grupos/${id}`).subscribe({
      next: (respuesta) => {
        this.grupoSeleccionadoSignal.set(respuesta.data || respuesta);
        this.cargandoSignal.set(false);
      },
      error: (error) => {
        this.errorSignal.set('Error al cargar el grupo');
        this.cargandoSignal.set(false);
      }
    });
  }

  crearGrupo(grupo: Partial<Grupo>): Promise<any> {
    return this.http.post(`${this.apiUrl}/grupos`, grupo).toPromise();
  }

  actualizarGrupo(id: string, grupo: Partial<Grupo>): Promise<any> {
    return this.http.put(`${this.apiUrl}/grupos/${id}`, grupo).toPromise();
  }

  eliminarGrupo(id: string): Promise<any> {
    return this.http.delete(`${this.apiUrl}/grupos/${id}`).toPromise();
  }

  agregarMiembro(grupoId: string, usuarioId: string): Promise<any> {
    return this.http.post(`${this.apiUrl}/grupos/${grupoId}/miembros`, { usuarioId }).toPromise();
  }

  eliminarMiembro(grupoId: string, usuarioId: string): Promise<any> {
    return this.http.delete(`${this.apiUrl}/grupos/${grupoId}/miembros/${usuarioId}`).toPromise();
  }

  completarRonda(rondaId: string, ganadorId: string): Promise<any> {
    return this.http.post(`${this.apiUrl}/rondas/${rondaId}/completar`, { ganadorId }).toPromise();
  }

  obtenerDetalleRonda(rondaId: string): Promise<any> {
    return this.http.get(`${this.apiUrl}/rondas/${rondaId}/detalle`).toPromise();
  }

  cargarDeudas(grupoId?: string): void {
    this.cargandoSignal.set(true);
    const url = grupoId ? `${this.apiUrl}/rondas/deudas?grupoId=${grupoId}` : `${this.apiUrl}/rondas/deudas`;
    
    this.http.get<any>(url).subscribe({
      next: (respuesta) => {
        this.deudasSignal.set(respuesta.data || respuesta);
        this.cargandoSignal.set(false);
      },
      error: (error) => {
        this.errorSignal.set('Error al cargar deudas');
        this.cargandoSignal.set(false);
      }
    });
  }
  pagarDeuda(deudaId: string, observacion?: string): Promise<any> {
    return this.http.put(`${this.apiUrl}/rondas/deudas/${deudaId}/pagar`, { observacion }).toPromise();
  }
  obtenerDeudasUsuario(usuarioId: string): Promise<any> {
    return this.http.get(`${this.apiUrl}/rondas/usuarios/${usuarioId}/deudas`).toPromise();
  }
  obtenerEstadisticas(): Promise<any> {
    return this.http.get(`${this.apiUrl}/rondas/estadisticas`).toPromise();
  }
  limpiarError(): void {
    this.errorSignal.set(null);
  }

  recargarTodo(): void {
    this.cargarUsuarios();
    this.cargarGrupos();
    this.cargarDeudas();
  }
}