import { Request, Response } from "express";
import { createPayment , getPayment} from "../services/paymentService";


export const createPaymentController = async (req: Request, res: Response) => {
  try {
    const { amount, order_id } = req.body; 

    if (!amount || !order_id) {
      return res
        .status(400)
        .json({ message: "Missing amount or order_id" });
    }

    const payment = await createPayment(amount, order_id);
    res.status(201).json({ message: "Payment created", payment });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const getPaymentController = async (req: Request, res: Response) => {
  const { id } = req.params;

    if (!id) {
    return res.status(400).json({ message: "Payment ID is required" });
  }

  // accept pay_{id} or id
  const Id = id.startsWith("pay_") ? Number(id.split("_")[1]) : Number(id);
 
  if (Number.isNaN(Id) || Id < 1) {
    return res.status(400).json({ message: "invalid id" });
  }

  try {
    const payment = await getPayment(Id);
    res.json(payment);
  } catch (err: any) {
    res.status(404).json({ message: err.message });
  }
};