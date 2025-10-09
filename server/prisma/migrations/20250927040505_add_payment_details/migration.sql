-- CreateTable
CREATE TABLE "public"."paymentDetails" (
    "upiNumber" TEXT NOT NULL,
    "Bankacount" INTEGER NOT NULL,
    "IFSCcode" TEXT NOT NULL,

    CONSTRAINT "paymentDetails_pkey" PRIMARY KEY ("upiNumber")
);
