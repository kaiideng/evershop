import { execute } from '@evershop/postgres-query-builder';

export default async (connection) => {
  // Create bundle table
  await execute(
    connection,
    `CREATE TABLE "bundle" (
      "bundle_id" INT GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1) PRIMARY KEY,
      "uuid" UUID NOT NULL DEFAULT gen_random_uuid (),
      "name" varchar NOT NULL,
      "sku" varchar NOT NULL,
      "price" decimal(12,4) NOT NULL,
      "special_price" decimal(12,4) DEFAULT NULL,
      "special_price_from" TIMESTAMP WITH TIME ZONE DEFAULT NULL,
      "special_price_to" TIMESTAMP WITH TIME ZONE DEFAULT NULL,
      "stock_rule" varchar NOT NULL DEFAULT 'lowest',
      "participate_in_promotions" boolean NOT NULL DEFAULT TRUE,
      "status" boolean NOT NULL DEFAULT TRUE,
      "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      "updated_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "BUNDLE_UUID_UNIQUE" UNIQUE ("uuid"),
      CONSTRAINT "BUNDLE_SKU_UNIQUE" UNIQUE ("sku")
    )`
  );

  // Create bundle_product table
  await execute(
    connection,
    `CREATE TABLE "bundle_product" (
      "bundle_product_id" INT GENERATED ALWAYS AS IDENTITY (START WITH 1 INCREMENT BY 1) PRIMARY KEY,
      "bundle_id" INT NOT NULL,
      "product_id" INT NOT NULL,
      "qty" INT NOT NULL DEFAULT 1,
      CONSTRAINT "BUNDLE_PRODUCT_UNIQUE" UNIQUE ("bundle_id", "product_id"),
      CONSTRAINT "FK_BUNDLE_PRODUCT_BUNDLE" FOREIGN KEY ("bundle_id") REFERENCES "bundle" ("bundle_id") ON DELETE CASCADE,
      CONSTRAINT "FK_BUNDLE_PRODUCT_PRODUCT" FOREIGN KEY ("product_id") REFERENCES "product" ("product_id") ON DELETE CASCADE
    )`
  );

  // Create indexes
  await execute(
    connection,
    `CREATE INDEX "FK_BUNDLE_PRODUCT_BUNDLE" ON "bundle_product" ("bundle_id")`
  );
  await execute(
    connection,
    `CREATE INDEX "FK_BUNDLE_PRODUCT_PRODUCT" ON "bundle_product" ("product_id")`
  );
};
