import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ronda } from '../entidades/ronda.entity';
import { Pago } from '../entidades/pago.entity';
import { Deuda } from '../entidades/deuda.entity';
import { MiembroGrupo } from '../entidades/miembro-grupo.entity';
import { Grupo } from '../entidades/grupo.entity';
import { CompletarRondaDto } from './dto/completar-ronda.dto';
import { PagarDeudaDto } from './dto/pagar-deuda.dto';

@Injectable()
export class RondasService {
  constructor(
    @InjectRepository(Ronda)
    private rondaRepositorio: Repository<Ronda>,
    @InjectRepository(Pago)
    private pagoRepositorio: Repository<Pago>,
    @InjectRepository(Deuda)
    private deudaRepositorio: Repository<Deuda>,
    @InjectRepository(MiembroGrupo)
    private miembroRepositorio: Repository<MiembroGrupo>,
    @InjectRepository(Grupo)
    private grupoRepositorio: Repository<Grupo>,
  ) {}

  async completarRonda(rondaId: string, completarRondaDto: CompletarRondaDto): Promise<any> {
    const ronda = await this.rondaRepositorio.findOne({
      where: { id: rondaId },
      relations: ['grupo', 'grupo.miembros', 'grupo.miembros.usuario'],
    });

    if (!ronda) {
      throw new NotFoundException(`Ronda con ID ${rondaId} no encontrada`);
    }

    if (ronda.estado === 'completada') {
      throw new BadRequestException('Esta ronda ya ha sido completada');
    }
    const miembros = await this.miembroRepositorio.find({
      where: { grupoId: ronda.grupoId, estado: 'activo' },
      relations: ['usuario'],
    });
    if (miembros.length === 0) {
      throw new BadRequestException('El grupo no tiene miembros activos');
    }
    const esMiembro = miembros.some(m => m.usuarioId === completarRondaDto.ganadorId);
    if (!esMiembro) {
      throw new BadRequestException('El ganador debe ser miembro del grupo');
    }
    const pagos: any[] = [];
    for (const miembro of miembros) {
      const pagoData = {
        rondaId: rondaId,
        usuarioId: miembro.usuarioId,
        monto: ronda.monto,
        estado: miembro.usuarioId === completarRondaDto.ganadorId ? 'completado' : 'pendiente',
      };
      if (miembro.usuarioId === completarRondaDto.ganadorId) {
        pagoData['observacion'] = 'Ganador de la ronda';
      }
      pagos.push(pagoData);
    }
    await this.pagoRepositorio.save(pagos);
    const deudas: any[] = [];
    for (const miembro of miembros) {
      if (miembro.usuarioId !== completarRondaDto.ganadorId) {
        const deudaData = {
          usuarioId: miembro.usuarioId,
          grupoId: ronda.grupoId,
          rondaId: rondaId,
          monto: ronda.monto,
          descripcion: `Pendiente de pago - Ronda ${ronda.numeroRonda} - ${ronda.grupo.nombre}`,
          estado: 'pendiente',
        };
        deudas.push(deudaData);
      }
    }
    await this.deudaRepositorio.save(deudas);
    await this.rondaRepositorio.update(rondaId, {
      ganadorId: completarRondaDto.ganadorId,
      estado: 'completada',
      fechaCompletada: new Date(),
    });
    const grupo = await this.grupoRepositorio.findOne({ where: { id: ronda.grupoId } });
    if (grupo) {
      const nuevasRondasCompletadas = grupo.rondasCompletadas + 1;
      const nuevoEstado = nuevasRondasCompletadas === grupo.totalRondas ? 'finalizado' : grupo.estado;
      await this.grupoRepositorio.update(ronda.grupoId, {
        rondasCompletadas: nuevasRondasCompletadas,
        estado: nuevoEstado,
      });
    }

    return this.obtenerDetalleRonda(rondaId);
  }

  async obtenerDetalleRonda(rondaId: string) {
    const ronda = await this.rondaRepositorio.findOne({
      where: { id: rondaId },
      relations: ['ganador', 'pagos', 'pagos.usuario', 'grupo'],
    });
    
    if (!ronda) {
      throw new NotFoundException(`Ronda con ID ${rondaId} no encontrada`);
    }
    
    return {
      id: ronda.id,
      numeroRonda: ronda.numeroRonda,
      monto: ronda.monto,
      estado: ronda.estado,
      fechaProgramada: ronda.fechaProgramada,
      fechaCompletada: ronda.fechaCompletada,
      ganador: ronda.ganador ? {
        id: ronda.ganador.id,
        nombre: ronda.ganador.nombre,
        email: ronda.ganador.email,
      } : null,
      pagos: ronda.pagos ? ronda.pagos.map(pago => ({
        id: pago.id,
        monto: pago.monto,
        estado: pago.estado,
        fechaPago: pago.fechaPago,
        usuario: pago.usuario ? {
          id: pago.usuario.id,
          nombre: pago.usuario.nombre,
          email: pago.usuario.email,
        } : null,
        observacion: pago.observacion,
      })) : [],
    };
  }

  async obtenerDeudores(grupoId?: string): Promise<any[]> {
    const whereCondition: any = { estado: 'pendiente' };
    if (grupoId) {
      whereCondition.grupoId = grupoId;
    }
    
    const deudas = await this.deudaRepositorio.find({
      where: whereCondition,
      relations: ['usuario', 'grupo', 'ronda'],
      order: { fechaCreacion: 'DESC' },
    });
    
    return deudas.map(deuda => ({
      id: deuda.id,
      monto: deuda.monto,
      descripcion: deuda.descripcion,
      estado: deuda.estado,
      fechaCreacion: deuda.fechaCreacion,
      usuario: deuda.usuario ? {
        id: deuda.usuario.id,
        nombre: deuda.usuario.nombre,
        email: deuda.usuario.email,
        telefono: deuda.usuario.telefono,
      } : null,
      grupo: deuda.grupo ? {
        id: deuda.grupo.id,
        nombre: deuda.grupo.nombre,
      } : null,
      ronda: deuda.ronda ? {
        id: deuda.ronda.id,
        numeroRonda: deuda.ronda.numeroRonda,
      } : null,
    }));
  }

  async pagarDeuda(deudaId: string, pagarDeudaDto: PagarDeudaDto): Promise<{ mensaje: string }> {
    const deuda = await this.deudaRepositorio.findOne({
      where: { id: deudaId },
    });
    
    if (!deuda) {
      throw new NotFoundException(`Deuda con ID ${deudaId} no encontrada`);
    }
    
    if (deuda.estado === 'pagada') {
      throw new BadRequestException('Esta deuda ya ha sido pagada');
    }

    await this.deudaRepositorio.update(deudaId, {
      estado: 'pagada',
      fechaPago: new Date(),
    });
    
    await this.pagoRepositorio.update(
      { rondaId: deuda.rondaId, usuarioId: deuda.usuarioId },
      { 
        estado: 'completado',
        observacion: pagarDeudaDto.observacion || 'Pagado en fecha posterior'
      }
    );
    
    return { mensaje: 'Deuda pagada exitosamente' };
  }

  async obtenerDeudasUsuario(usuarioId: string) {
    const deudas = await this.deudaRepositorio.find({
      where: { usuarioId, estado: 'pendiente' },
      relations: ['grupo', 'ronda'],
      order: { fechaCreacion: 'DESC' },
    });
    
    const totalMonto = deudas.reduce((sum, deuda) => sum + Number(deuda.monto), 0);
    
    return {
      totalDeudas: deudas.length,
      montoTotal: totalMonto,
      deudas: deudas.map(deuda => ({
        id: deuda.id,
        monto: deuda.monto,
        descripcion: deuda.descripcion,
        fechaCreacion: deuda.fechaCreacion,
        grupo: deuda.grupo ? {
          id: deuda.grupo.id,
          nombre: deuda.grupo.nombre,
        } : null,
        ronda: deuda.ronda ? {
          id: deuda.ronda.id,
          numeroRonda: deuda.ronda.numeroRonda,
        } : null,
      })),
    };
  }

  async obtenerEstadisticas() {
    const deudasPendientes = await this.deudaRepositorio.count({ where: { estado: 'pendiente' } });
    const deudasPagadas = await this.deudaRepositorio.count({ where: { estado: 'pagada' } });
    
    const montoPendiente = await this.deudaRepositorio
      .createQueryBuilder('deuda')
      .select('SUM(deuda.monto)', 'total')
      .where('deuda.estado = :estado', { estado: 'pendiente' })
      .getRawOne();
    
    const rondasCompletadas = await this.rondaRepositorio.count({ where: { estado: 'completada' } });
    const rondasPendientes = await this.rondaRepositorio.count({ where: { estado: 'pendiente' } });
    
    return {
      deudas: {
        pendientes: deudasPendientes,
        pagadas: deudasPagadas,
        montoPendiente: Number(montoPendiente?.total) || 0,
      },
      rondas: {
        completadas: rondasCompletadas,
        pendientes: rondasPendientes,
      },
    };
  }
}