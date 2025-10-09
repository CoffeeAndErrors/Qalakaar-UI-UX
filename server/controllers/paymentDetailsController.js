import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const paymentDetails = async (req, res) => {
  try {
    const { upiNumber, Bankacount, IFSCcode } = req.body;

    // if (!upiNumber || !Bankacount || !IFSCcode) {
    //   return res.status(400).json({ message: "All fields are mandatory" });
    // }

    const payment = await prisma.paymentDetails.create({
      data: {
        upiNumber,
        Bankacount,
        IFSCcode,
      },
    });
    console.log("payment details are:",payment)
    return res.status(201).json({
      message: "Payment details saved successfully",
      payment,
    });
  } catch (err) {
    console.error("Error saving payment details:", err);

    // Optionally log more details if Prisma error
    if (err.code) {
      console.error("Prisma error code:", err.code);
    }

    res.status(500).json({
      message: "Error submitting payment details",
      error: err.message,
    });
  }
};
