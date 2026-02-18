/*
  Warnings:

  - The values [ADMIN,SUPER_ADMIN] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Role_new" AS ENUM ('AUTHOR', 'READER');
ALTER TABLE "public"."ApprovedAuthor" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "public"."users" ALTER COLUMN "role" DROP DEFAULT;
ALTER TABLE "users" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TABLE "ApprovedAuthor" ALTER COLUMN "role" TYPE "Role_new" USING ("role"::text::"Role_new");
ALTER TYPE "Role" RENAME TO "Role_old";
ALTER TYPE "Role_new" RENAME TO "Role";
DROP TYPE "public"."Role_old";
ALTER TABLE "ApprovedAuthor" ALTER COLUMN "role" SET DEFAULT 'AUTHOR';
ALTER TABLE "users" ALTER COLUMN "role" SET DEFAULT 'READER';
COMMIT;
