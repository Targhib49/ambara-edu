-- Course icon and "under maintenance" flag. Both additive with safe defaults,
-- so this can run before the code that reads them is deployed.
ALTER TABLE "Track" ADD COLUMN "iconImagePath" TEXT;
ALTER TABLE "Track" ADD COLUMN "maintenance" BOOLEAN NOT NULL DEFAULT false;
