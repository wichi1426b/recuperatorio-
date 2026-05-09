import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  CreateDateColumn, 
  UpdateDateColumn, 
  OneToMany 
} from 'typeorm';
import { MiembroGrupo } from './miembro-grupo.entity';
import { Ronda } from './ronda.entity';

@Entity('grupos')
export class Grupo {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  nombre!: string;

  @Column({ type: 'text', nullable: true })
  descripcion!: string;

  @Column({ name: 'monto_por_ronda', type: 'decimal', precision: 10, scale: 2 })
  montoPorRonda!: number;

  @Column({ name: 'total_rondas', type: 'int' })
  totalRondas!: number;

  @Column({ name: 'rondas_completadas', type: 'int', default: 0 })
  rondasCompletadas!: number;

  @Column({ type: 'varchar', length: 20, default: 'activo' })
  estado!: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion!: Date;

  @UpdateDateColumn({ name: 'fecha_actualizacion' })
  fechaActualizacion!: Date;

  @OneToMany(() => MiembroGrupo, miembro => miembro.grupo, { cascade: true })
  miembros!: MiembroGrupo[];

  @OneToMany(() => Ronda, ronda => ronda.grupo, { cascade: true })
  rondas!: Ronda[];
}