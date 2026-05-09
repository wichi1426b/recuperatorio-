import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entidades/usuario.entity';
import { CrearUsuarioDto } from './dto/crear-usuario.dto';
import { ActualizarUsuarioDto } from './dto/actualizar-usuario.dto';
import { RespuestaUsuarioDto } from './dto/respuesta-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private usuarioRepositorio: Repository<Usuario>,
  ) {}

  async crear(crearUsuarioDto: CrearUsuarioDto): Promise<RespuestaUsuarioDto> {
    const emailExistente = await this.usuarioRepositorio.findOne({
      where: { email: crearUsuarioDto.email },
    });
    
    if (emailExistente) {
      throw new ConflictException(`El email ${crearUsuarioDto.email} ya está registrado`);
    }

    const usuario = this.usuarioRepositorio.create(crearUsuarioDto);
    const usuarioGuardado = await this.usuarioRepositorio.save(usuario);
    
    return new RespuestaUsuarioDto(usuarioGuardado);
  }

  async obtenerTodos(): Promise<RespuestaUsuarioDto[]> {
    const usuarios = await this.usuarioRepositorio.find({
      where: { estado: 'activo' },
      order: { fechaCreacion: 'DESC' },
    });
    
    return usuarios.map(usuario => new RespuestaUsuarioDto(usuario));
  }

  async obtenerPorId(id: string): Promise<RespuestaUsuarioDto> {
    const usuario = await this.usuarioRepositorio.findOne({
      where: { id },
      relations: ['grupos', 'grupos.grupo', 'deudas', 'deudas.ronda', 'deudas.grupo'],
    });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    
    return new RespuestaUsuarioDto(usuario);
  }

  async actualizar(id: string, actualizarUsuarioDto: ActualizarUsuarioDto): Promise<RespuestaUsuarioDto> {
    const usuario = await this.usuarioRepositorio.findOne({ where: { id } });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    if (actualizarUsuarioDto.email && actualizarUsuarioDto.email !== usuario.email) {
      const emailExistente = await this.usuarioRepositorio.findOne({
        where: { email: actualizarUsuarioDto.email },
      });
      
      if (emailExistente) {
        throw new ConflictException(`El email ${actualizarUsuarioDto.email} ya está registrado`);
      }
    }

    await this.usuarioRepositorio.update(id, actualizarUsuarioDto);
    const usuarioActualizado = await this.usuarioRepositorio.findOne({ where: { id } });
    
    if (!usuarioActualizado) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado después de actualizar`);
    }
    
    return new RespuestaUsuarioDto(usuarioActualizado);
  }

  async eliminar(id: string): Promise<{ mensaje: string }> {
    const usuario = await this.usuarioRepositorio.findOne({ where: { id } });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    await this.usuarioRepositorio.update(id, { estado: 'inactivo' });
    
    return { mensaje: `Usuario ${usuario.nombre} eliminado exitosamente` };
  }

  async obtenerDeudas(id: string) {
    const usuario = await this.usuarioRepositorio.findOne({
      where: { id },
      relations: ['deudas', 'deudas.grupo', 'deudas.ronda'],
    });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    
    const deudasPendientes = usuario.deudas.filter(deuda => deuda.estado === 'pendiente');
    
    return {
      usuario: usuario.nombre,
      totalDeudas: deudasPendientes.length,
      montoTotal: deudasPendientes.reduce((sum, deuda) => sum + Number(deuda.monto), 0),
      deudas: deudasPendientes,
    };
  }
}