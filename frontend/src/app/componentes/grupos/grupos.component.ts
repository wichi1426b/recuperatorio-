import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PasanakuService } from '../../servicios/pasanaku.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { Grupo } from '../../modelos/grupo.modelo';

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './grupos.component.html',
  styleUrls: ['./grupos.component.css']
})
export class GruposComponent implements OnInit {
  protected servicio = inject(PasanakuService);
  private notificaciones = inject(NotificacionService);
  
  mostrarModalGrupo = signal(false);
  mostrarModalMiembro = signal(false);
  editandoGrupo = signal<Grupo | null>(null);
  grupoSeleccionado = signal<Grupo | null>(null);
  usuarioSeleccionadoId = signal('');
  
  formularioGrupo = {
    nombre: '',
    descripcion: '',
    montoPorRonda: 0,
    totalRondas: 0
  };
  
  ngOnInit(): void {
    this.servicio.cargarGrupos();
    this.servicio.cargarUsuarios();
  }
  
  abrirModalCrearGrupo(): void {
    this.editandoGrupo.set(null);
    this.formularioGrupo = { nombre: '', descripcion: '', montoPorRonda: 0, totalRondas: 0 };
    this.mostrarModalGrupo.set(true);
  }
  
  editarGrupo(grupo: Grupo): void {
    this.editandoGrupo.set(grupo);
    this.formularioGrupo = {
      nombre: grupo.nombre,
      descripcion: grupo.descripcion || '',
      montoPorRonda: grupo.montoPorRonda,
      totalRondas: grupo.totalRondas
    };
    this.mostrarModalGrupo.set(true);
  }
  
  async guardarGrupo(): Promise<void> {
    if (!this.formularioGrupo.nombre || this.formularioGrupo.montoPorRonda <= 0 || this.formularioGrupo.totalRondas <= 0) {
      this.notificaciones.mostrarError('Complete todos los campos requeridos');
      return;
    }
    
    try {
      if (this.editandoGrupo()) {
        await this.servicio.actualizarGrupo(this.editandoGrupo()!.id, this.formularioGrupo);
        this.notificaciones.mostrarExito('Grupo actualizado exitosamente');
      } else {
        await this.servicio.crearGrupo(this.formularioGrupo);
        this.notificaciones.mostrarExito('Grupo creado exitosamente');
      }
      
      this.servicio.cargarGrupos();
      this.cerrarModalGrupo();
    } catch (error) {
      this.notificaciones.mostrarError('Error al guardar el grupo');
    }
  }
  
  async eliminarGrupo(id: string, nombre: string): Promise<void> {
    if (confirm(`¿Estás seguro de eliminar el grupo "${nombre}"? Se perderán todas las rondas y deudas.`)) {
      try {
        await this.servicio.eliminarGrupo(id);
        this.notificaciones.mostrarExito('Grupo eliminado exitosamente');
        this.servicio.cargarGrupos();
      } catch (error) {
        this.notificaciones.mostrarError('Error al eliminar el grupo');
      }
    }
  }
  
  abrirModalAgregarMiembro(grupo: Grupo): void {
    this.grupoSeleccionado.set(grupo);
    this.usuarioSeleccionadoId.set('');
    this.mostrarModalMiembro.set(true);
  }
  
  async agregarMiembro(): Promise<void> {
    if (!this.usuarioSeleccionadoId()) {
      this.notificaciones.mostrarError('Seleccione un usuario');
      return;
    }
    
    try {
      await this.servicio.agregarMiembro(this.grupoSeleccionado()!.id, this.usuarioSeleccionadoId());
      this.notificaciones.mostrarExito('Miembro agregado exitosamente');
      this.servicio.cargarGrupos();
      this.mostrarModalMiembro.set(false);
    } catch (error) {
      this.notificaciones.mostrarError('Error al agregar miembro');
    }
  }
  
  async eliminarMiembro(grupoId: string, usuarioId: string, nombreUsuario: string): Promise<void> {
    if (confirm(`¿Eliminar a ${nombreUsuario} del grupo?`)) {
      try {
        await this.servicio.eliminarMiembro(grupoId, usuarioId);
        this.notificaciones.mostrarExito('Miembro eliminado del grupo');
        this.servicio.cargarGrupos();
      } catch (error) {
        this.notificaciones.mostrarError('Error al eliminar miembro');
      }
    }
  }
  
  cerrarModalGrupo(): void {
    this.mostrarModalGrupo.set(false);
    this.editandoGrupo.set(null);
  }
  
  cerrarModalMiembro(): void {
    this.mostrarModalMiembro.set(false);
    this.grupoSeleccionado.set(null);
  }
}