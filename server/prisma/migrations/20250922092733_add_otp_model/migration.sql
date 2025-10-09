/*
  Warnings:

  - A unique constraint covering the columns `[email,code]` on the table `OTP` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE INDEX "OTP_email_idx" ON "public"."OTP"("email");

-- CreateIndex
CREATE UNIQUE INDEX "OTP_email_code_key" ON "public"."OTP"("email", "code");
