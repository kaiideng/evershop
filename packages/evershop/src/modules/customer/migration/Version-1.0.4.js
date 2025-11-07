import { execute } from '@evershop/postgres-query-builder';

export default async (connection) => {
  // Create member level table
  await execute(
    connection,
    `CREATE TABLE "member_level" (
      "member_level_id" INT GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1) PRIMARY KEY,
      "uuid" UUID NOT NULL DEFAULT gen_random_uuid (),
      "level_name" varchar NOT NULL,
      "level_order" INT NOT NULL DEFAULT 0,
      "status" smallint NOT NULL DEFAULT 1,
      "description" text DEFAULT NULL,
      "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "MEMBER_LEVEL_UUID_UNIQUE" UNIQUE ("uuid")
    )`
  );

  // Create member level condition table
  await execute(
    connection,
    `CREATE TABLE "member_level_condition" (
      "condition_id" INT GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1) PRIMARY KEY,
      "member_level_id" INT NOT NULL,
      "condition_type" varchar NOT NULL,
      "condition_value" decimal(12,4) NOT NULL,
      "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "FK_MEMBER_LEVEL_CONDITION" FOREIGN KEY ("member_level_id") REFERENCES "member_level" ("member_level_id") ON DELETE CASCADE
    )`
  );

  // Create member level benefit table
  await execute(
    connection,
    `CREATE TABLE "member_level_benefit" (
      "benefit_id" INT GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1) PRIMARY KEY,
      "member_level_id" INT NOT NULL,
      "benefit_type" varchar NOT NULL,
      "benefit_value" jsonb NOT NULL,
      "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "FK_MEMBER_LEVEL_BENEFIT" FOREIGN KEY ("member_level_id") REFERENCES "member_level" ("member_level_id") ON DELETE CASCADE
    )`
  );

  // Create member level stats table
  await execute(
    connection,
    `CREATE TABLE "member_level_stats" (
      "stats_id" INT GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1) PRIMARY KEY,
      "member_level_id" INT NOT NULL,
      "member_count" INT NOT NULL DEFAULT 0,
      "benefit_usage" jsonb NOT NULL DEFAULT '{}',
      "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "FK_MEMBER_LEVEL_STATS" FOREIGN KEY ("member_level_id") REFERENCES "member_level" ("member_level_id") ON DELETE CASCADE,
      CONSTRAINT "MEMBER_LEVEL_STATS_UNIQUE" UNIQUE ("member_level_id")
    )`
  );

  // Add member_level_id column to customer table
  await execute(
    connection,
    `ALTER TABLE "customer" ADD COLUMN "member_level_id" INT DEFAULT NULL`
  );

  await execute(
    connection,
    `ALTER TABLE "customer" ADD CONSTRAINT "FK_CUSTOMER_MEMBER_LEVEL" FOREIGN KEY ("member_level_id") REFERENCES "member_level" ("member_level_id") ON DELETE SET NULL`
  );

  // Create indexes
  await execute(
    connection,
    `CREATE INDEX "FK_MEMBER_LEVEL_CONDITION" ON "member_level_condition" ("member_level_id")`
  );

  await execute(
    connection,
    `CREATE INDEX "FK_MEMBER_LEVEL_BENEFIT" ON "member_level_benefit" ("member_level_id")`
  );

  await execute(
    connection,
    `CREATE INDEX "FK_MEMBER_LEVEL_STATS" ON "member_level_stats" ("member_level_id")`
  );

  await execute(
    connection,
    `CREATE INDEX "FK_CUSTOMER_MEMBER_LEVEL" ON "customer" ("member_level_id")`
  );

  // Insert default member levels
  await execute(
    connection,
    `INSERT INTO "member_level" ("level_name", "level_order", "status", "description") VALUES
      ('Bronze', 1, 1, 'Basic member level'),
      ('Silver', 2, 1, 'Intermediate member level'),
      ('Gold', 3, 1, 'Advanced member level')`
  );

  // Insert default conditions for each level
  await execute(
    connection,
    `INSERT INTO "member_level_condition" ("member_level_id", "condition_type", "condition_value") VALUES
      (1, 'total_spent', 0),
      (1, 'order_count', 0),
      (2, 'total_spent', 1000),
      (2, 'order_count', 5),
      (3, 'total_spent', 5000),
      (3, 'order_count', 20)`
  );

  // Insert default benefits for each level
  await execute(
    connection,
    `INSERT INTO "member_level_benefit" ("member_level_id", "benefit_type", "benefit_value") VALUES
      (1, 'discount', '{"type": "percentage", "value": 5}'),
      (1, 'free_shipping_threshold', '{"value": 100}'),
      (2, 'discount', '{"type": "percentage", "value": 10}'),
      (2, 'free_shipping_threshold', '{"value": 50}'),
      (3, 'discount', '{"type": "percentage", "value": 15}'),
      (3, 'free_shipping_threshold', '{"value": 0}')`
  );

  // Insert default stats for each level
  await execute(
    connection,
    `INSERT INTO "member_level_stats" ("member_level_id", "member_count", "benefit_usage") VALUES
      (1, 0, '{"discount": 0, "free_shipping": 0}'),
      (2, 0, '{"discount": 0, "free_shipping": 0}'),
      (3, 0, '{"discount": 0, "free_shipping": 0}')`
  );
};