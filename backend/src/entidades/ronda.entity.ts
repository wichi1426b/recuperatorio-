import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  ManyToOne, 
  JoinColumn, 
  CreateDateColumn, 
  UpdateDateColumn,
  OneToMany 
} from 'typeorm';
import { Grupo } from './grupo.entity';
import { Usuario } from './usuario.entity';
import { Pago } from './pago.entity';

@Entity('rondas')
export class Ronda {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'grupo_id' })
  grupoId!: string;

  @Column({ name: 'numero_ronda', type: 'int' })
  numeroRonda!: number;

  @Column({ name: 'ganador_id', nullable: true })
  ganadorId!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto!: number;

  @Column({ type: 'varchar', length: 20, default: 'pendiente' })
  estado!: string; // pendiente, completada, cancelada

  @Column({ name: 'fecha_programada', type: 'datetime' })
  fechaProgramada!: Date;

  @Column({ name: 'fecha_completada', type: 'datetime', nullable: true })
  fechaCompletada!: Date;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion!: Date;

  @UpdateDateColumn({ name: 'fecha_actualizacion' })
  fechaActualizacion!: Date;

  @ManyToOne(() => Grupo, grupo => grupo.rondas)
  @JoinColumn({ name: 'grupo_id' })
  grupo!: Grupo;

  @ManyToOne(() => Usuario, usuario => usuario.rondasGanadas)
  @JoinColumn({ name: 'ganador_id' })
  ganador!: Usuario;

  @OneToMany(() => Pago, pago => pago.ronda, { cascade: true })
  pagos!: Pago[];
}