import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Departamento {
  @PrimaryGeneratedColumn()
  id_departamento: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 100, nullable: true })
  ubicacion: string;

  @Column({ length: 20, nullable: true })
  telefono: string;
}
