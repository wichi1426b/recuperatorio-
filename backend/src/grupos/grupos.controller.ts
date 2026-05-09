import { Controller, Get, Post, Put, Delete, Body, Param, HttpStatus, HttpCode } from '@nestjs/common';
import { GruposService } from './grupos.service';
import { CrearGrupoDto } from './dto/crear-grupo.dto';
import { ActualizarGrupoDto } from './dto/actualizar-grupo.dto';
import { AgregarMiembroDto } from './dto/agregar-miembro.dto';

@Controller('grupos')
export class GruposController {
  constructor(private readonly gruposService: GruposService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async crear(@Body() crearGrupoDto: CrearGrupoDto) {
    const grupo = await this.gruposService.crear(crearGrupoDto);
    return {
      exito: true,
      mensaje: 'Grupo creado exitosamente',
      data: grupo,
      timestamp: new Date().toISOString(),
    };
  }

  @Get()
  async obtenerTodos() {
    const grupos = await this.gruposService.obtenerTodos();
    return {
      exito: true,
      mensaje: 'Grupos obtenidos exitosamente',
      data: grupos,
      total: grupos.length,
      timestamp: new Date().toISOString(),
    };
  }

  @Get(':id')
  async obtenerPorId(@Param('id') id: string) {
    const grupo = await this.gruposService.obtenerPorId(id);
    return {
      exito: true,
      mensaje: 'Grupo obtenido exitosamente',
      data: grupo,
      timestamp: new Date().toISOString(),
    };
  }

  @Get(':id/miembros')
  async obtenerMiembros(@Param('id') id: string) {
    const miembros = await this.gruposService.obtenerMiembros(id);
    return {
      exito: true,
      mensaje: 'Miembros del grupo obtenidos exitosamente',
      data: miembros,
      timestamp: new Date().toISOString(),
    };
  }

  @Get(':id/rondas')
  async obtenerRondas(@Param('id') id: string) {
    const rondas = await this.gruposService.obtenerRondas(id);
    return {
      exito: true,
      mensaje: 'Rondas del grupo obtenidas exitosamente',
      data: rondas,
      timestamp: new Date().toISOString(),
    };
  }

  @Post(':id/miembros')
  async agregarMiembro(@Param('id') id: string, @Body() agregarMiembroDto: AgregarMiembroDto) {
    const grupo = await this.gruposService.agregarMiembro(id, agregarMiembroDto.usuarioId);
    return {
      exito: true,
      mensaje: 'Miembro agregado exitosamente',
      data: grupo,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete(':id/miembros/:usuarioId')
  async eliminarMiembro(@Param('id') id: string, @Param('usuarioId') usuarioId: string) {
    const resultado = await this.gruposService.eliminarMiembro(id, usuarioId);
    return {
      exito: true,
      mensaje: resultado.mensaje,
      timestamp: new Date().toISOString(),
    };
  }

  @Put(':id')
  async actualizar(@Param('id') id: string, @Body() actualizarGrupoDto: ActualizarGrupoDto) {
    const grupo = await this.gruposService.actualizar(id, actualizarGrupoDto);
    return {
      exito: true,
      mensaje: 'Grupo actualizado exitosamente',
      data: grupo,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete(':id')
  async eliminar(@Param('id') id: string) {
    const resultado = await this.gruposService.eliminar(id);
    return {
      exito: true,
      mensaje: resultado.mensaje,
      timestamp: new Date().toISOString(),
    };
  }
}