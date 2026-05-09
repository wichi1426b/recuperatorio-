import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PasanakuService } from '../../servicios/pasanaku.service';
import { NotificacionService } from '../../servicios/notificacion.service';

@Component({
  selector: 'app-deudores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './deudores.component.html',
  styleUrls: ['./deudores.component.css']
})
export class DeudoresComponent implements OnInit {
  protected servicio = inject(PasanakuService);
  protected notificaciones = inject(NotificacionService);
  
  grupoFiltroId = signal('');
  formularioPago = signal<{ [key: string]: { observacion: string } }>({});
  
  ngOnInit(): void {
    this.servicio.cargarDeudas();
    this.servicio.cargarGrupos();
  }
  
  filtrarPorGrupo(): void {
    this.servicio.cargarDeudas(this.grupoFiltroId() || undefined);
  }
  
  async marcarComoPagada(deudaId: string): Promise<void> {
    const observacion = this.formularioPago()[deudaId]?.observacion || '';
    
    if (confirm('¿Marcar esta deuda como pagada?')) {
      try {
        await this.servicio.pagarDeuda(deudaId, observacion);
        this.notificaciones.mostrarExito('Deuda marcada como pagada');
        this.filtrarPorGrupo();
        this.servicio.cargarGrupos();
      } catch (error) {
        this.notificaciones.mostrarError('Error al pagar la deuda');
      }
    }
  }
  
  actualizarObservacion(deudaId: string, observacion: string): void {
    this.formularioPago.update(prev => ({
      ...prev,
      [deudaId]: { observacion }
    }));
  }
  
  formatearFecha(fecha: string | Date): string {
    return new Date(fecha).toLocaleDateString('es-ES');
  }
  
  getTotalDeudas(): number {
    return this.servicio.totalDeudas();
  }
  
  getTotalMonto(): number {
    return this.servicio.totalMontoDeudas();
  }
}