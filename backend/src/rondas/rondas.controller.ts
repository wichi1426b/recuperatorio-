import { Controller, Get, Post, Put, Body, Param, Query, HttpStatus, HttpCode } from '@nestjs/common';
import { RondasService } from './rondas.service';
import { CompletarRondaDto } from './dto/completar-ronda.dto';
import { PagarDeudaDto } from './dto/pagar-deuda.dto';

@Controller('rondas')
export class RondasController {
  constructor(private readonly rondasService: RondasService) {}

  @Post(':id/completar')
  @HttpCode(HttpStatus.OK)
  async completarRonda(@Param('id') id: string, @Body() completarRondaDto: CompletarRondaDto) {
    const ronda = await this.rondasService.completarRonda(id, completarRondaDto);
    return {
      exito: true,
      mensaje: 'Ronda completada exitosamente',
      data: ronda,
      timestamp: new Date().toISOString(),
    };
  }

  @Get(':id/detalle')
  async obtenerDetalleRonda(@Param('id') id: string) {
    const ronda = await this.rondasService.obtenerDetalleRonda(id);
    return {
      exito: true,
      mensaje: 'Detalle de ronda obtenido exitosamente',
      data: ronda,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('deudas')
  async obtenerDeudores(@Query('grupoId') grupoId?: string) {
    const deudores = await this.rondasService.obtenerDeudores(grupoId);
    return {
      exito: true,
      mensaje: 'Lista de deudores obtenida exitosamente',
      data: deudores,
      total: deudores.length,
      timestamp: new Date().toISOString(),
    };
  }

  @Put('deudas/:id/pagar')
  async pagarDeuda(@Param('id') id: string, @Body() pagarDeudaDto: PagarDeudaDto) {
    const resultado = await this.rondasService.pagarDeuda(id, pagarDeudaDto);
    return {
      exito: true,
      mensaje: resultado.mensaje,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('usuarios/:usuarioId/deudas')
  async obtenerDeudasUsuario(@Param('usuarioId') usuarioId: string) {
    const deudas = await this.rondasService.obtenerDeudasUsuario(usuarioId);
    return {
      exito: true,
      mensaje: 'Deudas del usuario obtenidas exitosamente',
      data: deudas,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('estadisticas')
  async obtenerEstadisticas() {
    const estadisticas = await this.rondasService.obtenerEstadisticas();
    return {
      exito: true,
      mensaje: 'Estadísticas obtenidas exitosamente',
      data: estadisticas,
      timestamp: new Date().toISOString(),
    };
  }
}