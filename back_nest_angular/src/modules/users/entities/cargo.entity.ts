import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Cargo {
  @PrimaryGeneratedColumn()
  id_cargo: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true })
  salario_base: number;

  @Column({ length: 20, default: 'Activo' })
  estado: string;
}
