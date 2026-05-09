import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PasanakuService } from '../../servicios/pasanaku.service';
import { NotificacionService } from '../../servicios/notificacion.service';

@Component({
  selector: 'app-grupo-detalle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './grupo-detalle.component.html',
  styleUrls: ['./grupo-detalle.component.css']
})
export class GrupoDetalleComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  protected servicio = inject(PasanakuService);
  private notificaciones = inject(NotificacionService);
  
  grupo = this.servicio.grupoSeleccionado;
  ganadorSeleccionado = signal<Record<string, string>>({});

  get ganadorSeleccionadoValue() {
    return this.ganadorSeleccionado();
  }
  
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.servicio.cargarGrupoPorId(id);
    }
  }
  
  ngOnDestroy(): void {
    // Limpiar selección al salir
  }
  
  async completarRonda(rondaId: string, grupoId: string): Promise<void> {
    const ganadorId = this.ganadorSeleccionado()[rondaId];
    
    if (!ganadorId) {
      this.notificaciones.mostrarAdvertencia('Seleccione un ganador');
      return;
    }
    
    if (confirm('¿Confirmar el ganador de esta ronda?')) {
      try {
        await this.servicio.completarRonda(rondaId, ganadorId);
        this.notificaciones.mostrarExito('Ronda completada exitosamente');
        
        // Recargar datos
        this.servicio.cargarGrupoPorId(grupoId);
        this.servicio.cargarDeudas(grupoId);
      } catch (error) {
        this.notificaciones.mostrarError('Error al completar la ronda');
      }
    }
  }
  
  seleccionarGanador(rondaId: string, ganadorId: string): void {
    this.ganadorSeleccionado.update(prev => ({
      ...prev,
      [rondaId]: ganadorId
    }));
  }
  
  volver(): void {
    this.router.navigate(['/grupos']);
  }
  
  formatearFecha(fecha: string | Date): string {
    return new Date(fecha).toLocaleDateString('es-ES');
  }
}