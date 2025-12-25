import { Fees } from "../Models/Fees.js";

export const studentFeesAdd = async (req, res) => {
  const { studentId, amount, month, status, paidDate } = req.body;

  try {
    if (!studentId || !amount || !month) {
      return res.json({ message: "All field are required", success: false });
    }

    let user = await Fees.findOne({ studentId, month });
    // Check the the Payment
    if (user) {
      return res.json({
        message: "Fees already exists for this student",
        success: false,
      });
    }
    // Create a Fees  Desposit
    user = await Fees.create({
      studentId,
      amount,
      month,
      status: status || "Unpaid",
      paidDate: status === "Paid" ? paidDate : null,
    });
    res.json({
      message: "Fees record added successfully",
      success: true,
      user,
    });
  } catch (error) {
    return res.json({ message: error });
  }
};
