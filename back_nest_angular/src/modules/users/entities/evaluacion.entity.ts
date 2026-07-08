import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Empleado } from './user.entity';

@Entity()
export class Evaluacion {
  @PrimaryGeneratedColumn()
  id_evaluacion: number;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ type: 'numeric', precision: 5, scale: 2, nullable: true })
  calificacion: number;

  @Column({ type: 'text', nullable: true })
  observacion: string;

  @ManyToOne(() => Empleado)
  @JoinColumn({ name: 'id_empleado' })
  empleado: Empleado;
}
