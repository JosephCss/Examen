import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Empleado } from './user.entity';

@Entity()
export class HistorialLaboral {
  @PrimaryGeneratedColumn()
  id_historial: number;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ length: 100, nullable: true })
  cargo_anterior: string;

  @Column({ length: 100 })
  cargo_nuevo: string;

  @ManyToOne(() => Empleado)
  @JoinColumn({ name: 'id_empleado' })
  empleado: Empleado;
}
