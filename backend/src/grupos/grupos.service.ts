import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grupo } from '../entidades/grupo.entity';
import { MiembroGrupo } from '../entidades/miembro-grupo.entity';
import { Ronda } from '../entidades/ronda.entity';
import { Usuario } from '../entidades/usuario.entity';
import { CrearGrupoDto } from './dto/crear-grupo.dto';
import { ActualizarGrupoDto } from './dto/actualizar-grupo.dto';

@Injectable()
export class GruposService {
  constructor(
    @InjectRepository(Grupo)
    private grupoRepositorio: Repository<Grupo>,
    @InjectRepository(MiembroGrupo)
    private miembroRepositorio: Repository<MiembroGrupo>,
    @InjectRepository(Ronda)
    private rondaRepositorio: Repository<Ronda>,
    @InjectRepository(Usuario)
    private usuarioRepositorio: Repository<Usuario>,
  ) {}

  async crear(crearGrupoDto: CrearGrupoDto): Promise<any> {
    const grupo = this.grupoRepositorio.create({
      nombre: crearGrupoDto.nombre,
      descripcion: crearGrupoDto.descripcion,
      montoPorRonda: crearGrupoDto.montoPorRonda,
      totalRondas: crearGrupoDto.totalRondas,
      rondasCompletadas: 0,
      estado: 'activo',
    });
    
    const grupoGuardado = await this.grupoRepositorio.save(grupo);

    const rondas: any[] = [];
    const fechaInicio = new Date();
    
    for (let i = 1; i <= crearGrupoDto.totalRondas; i++) {
      const fechaProgramada = new Date(fechaInicio);
      fechaProgramada.setDate(fechaInicio.getDate() + (i - 1) * 7);
      
      rondas.push({
        grupoId: grupoGuardado.id,
        numeroRonda: i,
        monto: crearGrupoDto.montoPorRonda,
        fechaProgramada: fechaProgramada,
        estado: 'pendiente',
      });
    }
    
    await this.rondaRepositorio.save(rondas);
    return this.obtenerPorId(grupoGuardado.id);
  }

  async obtenerTodos(): Promise<any[]> {
    const grupos = await this.grupoRepositorio.find({
      where: { estado: 'activo' },
      relations: ['miembros', 'miembros.usuario', 'rondas'],
      order: { fechaCreacion: 'DESC' },
    });
    
    return grupos.map(grupo => ({
      id: grupo.id,
      nombre: grupo.nombre,
      descripcion: grupo.descripcion,
      montoPorRonda: grupo.montoPorRonda,
      totalRondas: grupo.totalRondas,
      rondasCompletadas: grupo.rondasCompletadas,
      estado: grupo.estado,
      fechaCreacion: grupo.fechaCreacion,
      miembros: grupo.miembros?.map(m => ({
        id: m.usuario.id,
        nombre: m.usuario.nombre,
        email: m.usuario.email,
        telefono: m.usuario.telefono,
        fechaIngreso: m.fechaIngreso
      })) || [],
      rondas: grupo.rondas?.map(r => ({
        id: r.id,
        numeroRonda: r.numeroRonda,
        estado: r.estado,
        monto: r.monto,
        fechaProgramada: r.fechaProgramada
      })) || [],
    }));
  }

  async obtenerPorId(id: string): Promise<any> {
    const grupo = await this.grupoRepositorio.findOne({
      where: { id },
      relations: [
        'miembros',
        'miembros.usuario',
        'rondas',
        'rondas.ganador',
        'rondas.pagos',
        'rondas.pagos.usuario',
      ],
    });
    
    if (!grupo) {
      throw new NotFoundException(`Grupo con ID ${id} no encontrado`);
    }
    
    return {
      id: grupo.id,
      nombre: grupo.nombre,
      descripcion: grupo.descripcion,
      montoPorRonda: grupo.montoPorRonda,
      totalRondas: grupo.totalRondas,
      rondasCompletadas: grupo.rondasCompletadas,
      estado: grupo.estado,
      fechaCreacion: grupo.fechaCreacion,
      miembros: grupo.miembros?.map(m => ({
        id: m.usuario.id,
        nombre: m.usuario.nombre,
        email: m.usuario.email,
        telefono: m.usuario.telefono,
        direccion: m.usuario.direccion,
        fechaIngreso: m.fechaIngreso
      })) || [],
      rondas: grupo.rondas?.map(r => ({
        id: r.id,
        numeroRonda: r.numeroRonda,
        monto: r.monto,
        estado: r.estado,
        fechaProgramada: r.fechaProgramada,
        fechaCompletada: r.fechaCompletada,
        ganador: r.ganador ? {
          id: r.ganador.id,
          nombre: r.ganador.nombre
        } : null,
        pagos: r.pagos?.map(p => ({
          id: p.id,
          usuarioId: p.usuarioId,
          monto: p.monto,
          estado: p.estado,
          fechaPago: p.fechaPago
        })) || []
      })) || [],
    };
  }

  async agregarMiembro(grupoId: string, usuarioId: string): Promise<any> {
    const grupo = await this.grupoRepositorio.findOne({ where: { id: grupoId } });
    if (!grupo) {
      throw new NotFoundException(`Grupo con ID ${grupoId} no encontrado`);
    }

    const usuario = await this.usuarioRepositorio.findOne({ where: { id: usuarioId } });
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${usuarioId} no encontrado`);
    }

    const miembroExistente = await this.miembroRepositorio.findOne({
      where: { usuarioId, grupoId },
    });
    
    if (miembroExistente) {
      throw new ConflictException('El usuario ya es miembro de este grupo');
    }

    const nuevoMiembro = this.miembroRepositorio.create({
      usuarioId,
      grupoId,
      estado: 'activo',
    });
    
    await this.miembroRepositorio.save(nuevoMiembro);
    return this.obtenerPorId(grupoId);
  }

  async eliminarMiembro(grupoId: string, usuarioId: string): Promise<{ mensaje: string }> {
    const miembro = await this.miembroRepositorio.findOne({
      where: { usuarioId, grupoId },
    });
    
    if (!miembro) {
      throw new NotFoundException('El usuario no es miembro de este grupo');
    }

    await this.miembroRepositorio.remove(miembro);
    return { mensaje: 'Miembro eliminado del grupo exitosamente' };
  }

  async actualizar(id: string, actualizarGrupoDto: ActualizarGrupoDto): Promise<any> {
    const grupo = await this.grupoRepositorio.findOne({ where: { id } });
    if (!grupo) {
      throw new NotFoundException(`Grupo con ID ${id} no encontrado`);
    }

    await this.grupoRepositorio.update(id, actualizarGrupoDto);
    return this.obtenerPorId(id);
  }

  async eliminar(id: string): Promise<{ mensaje: string }> {
    const grupo = await this.grupoRepositorio.findOne({ where: { id } });
    if (!grupo) {
      throw new NotFoundException(`Grupo con ID ${id} no encontrado`);
    }

    await this.grupoRepositorio.update(id, { estado: 'inactivo' });
    return { mensaje: `Grupo ${grupo.nombre} eliminado exitosamente` };
  }

  async obtenerMiembros(id: string) {
    const grupo = await this.obtenerPorId(id);
    return {
      grupo: grupo.nombre,
      totalMiembros: grupo.miembros?.length || 0,
      miembros: grupo.miembros,
    };
  }

  async obtenerRondas(id: string) {
    const rondas = await this.rondaRepositorio.find({
      where: { grupoId: id },
      relations: ['ganador', 'pagos'],
      order: { numeroRonda: 'ASC' },
    });
    
    return {
      totalRondas: rondas.length,
      rondasCompletadas: rondas.filter(r => r.estado === 'completada').length,
      rondas: rondas,
    };
  }
}