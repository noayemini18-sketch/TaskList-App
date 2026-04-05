const { MigrationInterface, QueryRunner } = require("typeorm");

class RemoveUserName1774768908335 {
    constructor() {
        this.name = 'RemoveUserName1774768908335';
    }

    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "tasks" DROP COLUMN "user_name"`);
    }

    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "tasks" ADD "user_name" character varying NOT NULL`);
    }
}

module.exports = { RemoveUserName1774768908335 };