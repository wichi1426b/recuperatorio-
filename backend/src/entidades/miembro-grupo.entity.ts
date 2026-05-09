import { 
  Entity, 
  PrimaryGeneratedColumn, 
  ManyToOne, 
  JoinColumn, 
  CreateDateColumn,
  Column,
  Unique 
} from 'typeorm';
import { Usuario } from './usuario.entity';
import { Grupo } from './grupo.entity';

@Entity('miembros_grupo')
@Unique(['usuarioId', 'grupoId'])
export class MiembroGrupo {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'usuario_id' })
  usuarioId!: string;

  @Column({ name: 'grupo_id' })
  grupoId!: string;

  @Column({ type: 'varchar', length: 20, default: 'activo' })
  estado!: string;

  @CreateDateColumn({ name: 'fecha_ingreso' })
  fechaIngreso!: Date;

  @ManyToOne(() => Usuario, usuario => usuario.grupos)
  @JoinColumn({ name: 'usuario_id' })
  usuario!: Usuario;

  @ManyToOne(() => Grupo, grupo => grupo.miembros)
  @JoinColumn({ name: 'grupo_id' })
  grupo!: Grupo;
}