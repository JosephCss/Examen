import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Empleado } from './user.entity';

@Entity()
export class Permisos {
  @PrimaryGeneratedColumn()
  id_permiso: number;

  @Column({ type: 'text' })
  motivo: string;

  @Column({ type: 'date' })
  fecha_inicio: Date;

  @Column({ type: 'date' })
  fecha_fin: Date;

  @Column({ length: 20, default: 'Pendiente' })
  estado: string;

  @ManyToOne(() => Empleado)
  @JoinColumn({ name: 'id_empleado' })
  empleado: Empleado;
}
