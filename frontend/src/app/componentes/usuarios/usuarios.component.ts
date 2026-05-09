import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PasanakuService } from '../../servicios/pasanaku.service';
import { NotificacionService } from '../../servicios/notificacion.service';
import { Usuario } from '../../modelos/usuario.modelo';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.css']
})
export class UsuariosComponent implements OnInit {
  protected servicio = inject(PasanakuService);
  private notificaciones = inject(NotificacionService);
  
  mostrarModal = signal(false);
  editandoUsuario = signal<Usuario | null>(null);
  
  formularioData = {
    nombre: '',
    email: '',
    telefono: '',
    direccion: ''
  };
  
  ngOnInit(): void {
    this.servicio.cargarUsuarios();
  }
  
  abrirModalCrear(): void {
    this.editandoUsuario.set(null);
    this.formularioData = { nombre: '', email: '', telefono: '', direccion: '' };
    this.mostrarModal.set(true);
  }
  
  editarUsuario(usuario: Usuario): void {
    this.editandoUsuario.set(usuario);
    this.formularioData = {
      nombre: usuario.nombre,
      email: usuario.email,
      telefono: usuario.telefono || '',
      direccion: usuario.direccion || ''
    };
    this.mostrarModal.set(true);
  }
  
  async guardarUsuario(): Promise<void> {
    if (!this.formularioData.nombre || !this.formularioData.email) {
      this.notificaciones.mostrarError('Nombre y email son requeridos');
      return;
    }
    
    try {
      if (this.editandoUsuario()) {
        await this.servicio.actualizarUsuario(this.editandoUsuario()!.id, this.formularioData);
        this.notificaciones.mostrarExito('Usuario actualizado exitosamente');
      } else {
        await this.servicio.crearUsuario(this.formularioData);
        this.notificaciones.mostrarExito('Usuario creado exitosamente');
      }
      
      this.servicio.cargarUsuarios();
      this.cerrarModal();
    } catch (error) {
      this.notificaciones.mostrarError('Error al guardar el usuario');
    }
  }
  
  async eliminarUsuario(id: string, nombre: string): Promise<void> {
    if (confirm(`¿Estás seguro de eliminar a ${nombre}?`)) {
      try {
        await this.servicio.eliminarUsuario(id);
        this.notificaciones.mostrarExito('Usuario eliminado exitosamente');
        this.servicio.cargarUsuarios();
      } catch (error) {
        this.notificaciones.mostrarError('Error al eliminar el usuario');
      }
    }
  }
  
  cerrarModal(): void {
    this.mostrarModal.set(false);
    this.editandoUsuario.set(null);
  }
}