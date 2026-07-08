import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Empleado } from './user.entity';

@Entity()
export class Asistencia {
  @PrimaryGeneratedColumn()
  id_asistencia: number;

  @Column({ type: 'date' })
  fecha: Date;

  @Column({ type: 'time', nullable: true })
  hora_entrada: Date;

  @Column({ type: 'time', nullable: true })
  hora_salida: Date;

  @Column({ length: 20, default: 'Presente' })
  estado: string;

  @ManyToOne(() => Empleado)
  @JoinColumn({ name: 'id_empleado' })
  empleado: Empleado;
}
