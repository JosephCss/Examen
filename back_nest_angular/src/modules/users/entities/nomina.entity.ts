import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Empleado } from './user.entity';

@Entity()
export class Nomina {
  @PrimaryGeneratedColumn()
  id_nomina: number;

  @Column({ type: 'int' })
  mes: number;

  @Column({ type: 'int' })
  anio: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  sueldo_base: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  bonos: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  descuentos: number;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  total: number;

  @ManyToOne(() => Empleado)
  @JoinColumn({ name: 'id_empleado' })
  empleado: Empleado;
}
