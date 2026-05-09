import { Controller, Get, Post, Put, Delete, Body, Param, HttpStatus, HttpCode } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async crear(@Body() crearUsuarioDto: CrearUsuarioDto) {
    const usuario = await this.usuariosService.crear(crearUsuarioDto);
    return {
      exito: true,
      mensaje: 'Usuario creado exitosamente',
      data: usuario,
      timestamp: new Date().toISOString(),
    };
  }

  @Get()
  async obtenerTodos() {
    const usuarios = await this.usuariosService.obtenerTodos();
    return {
      exito: true,
      mensaje: 'Usuarios obtenidos exitosamente',
      data: usuarios,
      total: usuarios.length,
      timestamp: new Date().toISOString(),
    };
  }

  @Get(':id')
  async obtenerPorId(@Param('id') id: string) {
    const usuario = await this.usuariosService.obtenerPorId(id);
    return {
      exito: true,
      mensaje: 'Usuario obtenido exitosamente',
      data: usuario,
      timestamp: new Date().toISOString(),
    };
  }

  @Get(':id/deudas')
  async obtenerDeudasUsuario(@Param('id') id: string) {
    const deudas = await this.usuariosService.obtenerDeudas(id);
    return {
      exito: true,
      mensaje: 'Deudas del usuario obtenidas exitosamente',
      data: deudas,
      timestamp: new Date().toISOString(),
    };
  }

  @Put(':id')
  async actualizar(@Param('id') id: string, @Body() actualizarUsuarioDto: ActualizarUsuarioDto) {
    const usuario = await this.usuariosService.actualizar(id, actualizarUsuarioDto);
    return {
      exito: true,
      mensaje: 'Usuario actualizado exitosamente',
      data: usuario,
      timestamp: new Date().toISOString(),
    };
  }

  @Delete(':id')
  async eliminar(@Param('id') id: string) {
    const resultado = await this.usuariosService.eliminar(id);
    return {
      exito: true,
      mensaje: resultado.mensaje,
      timestamp: new Date().toISOString(),
    };
  }
}