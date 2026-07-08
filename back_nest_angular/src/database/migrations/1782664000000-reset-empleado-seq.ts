import { MigrationInterface, QueryRunner } from "typeorm";

export class ResetEmpleadoSeq1782664000000 implements MigrationInterface {
    name = 'ResetEmpleadoSeq1782664000000'

    public async up(queryRunner: QueryRunner): Promise<void> {
        // Reiniciar secuencia de empleado a 1
        await queryRunner.query(`ALTER SEQUENCE "empleado_id_empleado_seq" RESTART WITH 1`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        // No es necesario revertir este cambio
    }

}
