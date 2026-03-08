/*
  Warnings:

  - You are about to drop the column `unsubscribeToken` on the `Subscriber` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Subscriber_unsubscribeToken_key";

-- AlterTable
ALTER TABLE "Subscriber" DROP COLUMN "unsubscribeToken",
ALTER COLUMN "verified" SET DEFAULT false;
