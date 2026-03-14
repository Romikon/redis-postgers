import { MigrationInterface, QueryRunner } from "typeorm";

export class FillProductsTable1773501570601 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            INSERT INTO "products" (name, price, amount, weight, created_at, updated_at)
            SELECT 
                '№' || i, 
                (random() * 500 + 10)::numeric(10,2), 
                (random() * 50)::int, 
                (random() * 10)::float,
                NOW(),
                NOW()
            FROM generate_series(1, 20000) AS i;
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
    }

}
