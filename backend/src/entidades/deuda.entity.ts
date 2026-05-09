import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  ManyToOne, 
  JoinColumn, 
  CreateDateColumn, 
  UpdateDateColumn 
} from 'typeorm';
import { Usuario } from './usuario.entity';
import { Grupo } from './grupo.entity';
import { Ronda } from './ronda.entity';

@Entity('deudas')
export class Deuda {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'usuario_id' })
  usuarioId!: string;

  @Column({ name: 'grupo_id' })
  grupoId!: string;

  @Column({ name: 'ronda_id' })
  rondaId!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto!: number;

  @Column({ type: 'text', nullable: true })
  descripcion!: string;

  @Column({ type: 'varchar', length: 20, default: 'pendiente' })
  estado!: string; 

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion!: Date;

  @Column({ name: 'fecha_pago', type: 'datetime', nullable: true })
  fechaPago!: Date;

  @UpdateDateColumn({ name: 'fecha_actualizacion' })
  fechaActualizacion!: Date;

  @ManyToOne(() => Usuario, usuario => usuario.deudas)
  @JoinColumn({ name: 'usuario_id' })
  usuario!: Usuario;

  @ManyToOne(() => Grupo)
  @JoinColumn({ name: 'grupo_id' })
  grupo!: Grupo;

  @ManyToOne(() => Ronda)
  @JoinColumn({ name: 'ronda_id' })
  ronda!: Ronda;
}