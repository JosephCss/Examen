import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Empleado } from './user.entity';

@Entity()
export class Vacaciones {
  @PrimaryGeneratedColumn()
  id_vacacion: number;

  @Column({ type: 'date' })
  fecha_inicio: Date;

  @Column({ type: 'date' })
  fecha_fin: Date;

  @Column({ type: 'text', nullable: true })
  motivo: string;

  @Column({ length: 20, default: 'Pendiente' })
  estado: string;

  @ManyToOne(() => Empleado)
  @JoinColumn({ name: 'id_empleado' })
  empleado: Empleado;
}
