import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  CreateDateColumn, 
  UpdateDateColumn, 
  OneToMany 
} from 'typeorm';
import { MiembroGrupo } from './miembro-grupo.entity';
import { Deuda } from './deuda.entity';
import { Pago } from './pago.entity';
import { Ronda } from './ronda.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  nombre!: string;

  @Column({ unique: true, type: 'varchar', length: 100 })
  email!: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telefono!: string;

  @Column({ type: 'text', nullable: true })
  direccion!: string;

  @Column({ type: 'varchar', length: 20, default: 'activo' })
  estado!: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion!: Date;

  @UpdateDateColumn({ name: 'fecha_actualizacion' })
  fechaActualizacion!: Date;

  @OneToMany(() => MiembroGrupo, miembro => miembro.usuario)
  grupos!: MiembroGrupo[];

  @OneToMany(() => Deuda, deuda => deuda.usuario)
  deudas!: Deuda[];

  @OneToMany(() => Pago, pago => pago.usuario)
  pagos!: Pago[];

  @OneToMany(() => Ronda, ronda => ronda.ganador)
  rondasGanadas!: Ronda[];
}