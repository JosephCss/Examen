import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTable1783389971468 implements MigrationInterface {
    name = 'CreateTable1783389971468'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "empleado" ALTER COLUMN "telefono" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "empleado" ALTER COLUMN "telefono" SET NOT NULL`);
    }

}
