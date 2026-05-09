import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module';
import { GruposModule } from './grupos/grupos.module';
import { RondasModule } from './rondas/rondas.module';
import { Usuario } from './entidades/usuario.entity';
import { Grupo } from './entidades/grupo.entity';
import { MiembroGrupo } from './entidades/miembro-grupo.entity';
import { Ronda } from './entidades/ronda.entity';
import { Pago } from './entidades/pago.entity';
import { Deuda } from './entidades/deuda.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '3306'),
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'Wi123.rb@RaM0s',
      database: process.env.DB_DATABASE || 'pasanaku_db',
      entities: [Usuario, Grupo, MiembroGrupo, Ronda, Pago, Deuda],
      synchronize: true, 
      logging: process.env.NODE_ENV === 'development',
      charset: 'utf8mb4',
      timezone: 'Z',
      extra: {
        connectionLimit: 10,
      },
    }),
    UsuariosModule,
    GruposModule,
    RondasModule,
  ],
})
export class AppModule {}