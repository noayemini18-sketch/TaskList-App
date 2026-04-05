const { MigrationInterface, QueryRunner } = require("typeorm");

class AddCreatedAt1774769636964 {
    constructor() {
        this.name = 'AddCreatedAt1774769636964';
    }

    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "tasks" ADD "createdAt" TIMESTAMP NOT NULL DEFAULT now()`);
    }

    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "tasks" DROP COLUMN "createdAt"`);
    }
}

module.exports = { AddCreatedAt1774769636964 };