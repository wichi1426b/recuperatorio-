import { 
  Entity, 
  Column, 
  PrimaryGeneratedColumn, 
  ManyToOne, 
  JoinColumn, 
  CreateDateColumn,
  Unique 
} from 'typeorm';
import { Ronda } from './ronda.entity';
import { Usuario } from './usuario.entity';

@Entity('pagos')
@Unique(['rondaId', 'usuarioId'])
export class Pago {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'ronda_id' })
  rondaId!: string;

  @Column({ name: 'usuario_id' })
  usuarioId!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto!: number;

  @CreateDateColumn({ name: 'fecha_pago' })
  fechaPago!: Date;

  @Column({ type: 'varchar', length: 20, default: 'pendiente' })
  estado!: string; 

  @Column({ type: 'text', nullable: true })
  observacion!: string | null; 

  @ManyToOne(() => Ronda, ronda => ronda.pagos)
  @JoinColumn({ name: 'ronda_id' })
  ronda!: Ronda;

  @ManyToOne(() => Usuario, usuario => usuario.pagos)
  @JoinColumn({ name: 'usuario_id' })
  usuario!: Usuario;
}