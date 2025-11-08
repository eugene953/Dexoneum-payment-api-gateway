import { Request, Response } from "express";
import prisma from "../config/prismaClient";
import { requestWithdrawal } from "../services/withdrawalService";


export const createWithdrawalController = async (req: Request, res: Response) => {
 const { amount, address, order_id} = req.body; 

  if (!amount || !address || !order_id) return res.status(400).json({ message: "Missing amount, address or order_id" });
 
  try {
    const created = await requestWithdrawal(amount, address, order_id);
    res.status(201).json({ message: "Withdrawal requested", withdrawal: created });
  } catch (err: any) {
    console.error("Withdrawal error:", err);
     res.status(500).json({ message: err.message || "Internal server error" });
  }
};


export const getWithdrawalController = async (req: Request, res: Response) => {
 const {id} = req.params;

 if (!id) return res.status(400).json({ message: "Withdrawal ID is required" });

   // Parse ID 
 const Id = id.startsWith("wd_") ? Number(id.split("_")[1]) : Number(id);
  if (!Id) return res.status(400).json({ message: "invalid id" });

  try{
     const tx = await prisma.transaction.findUnique({ where: { id: Id } });
    if (!tx) return res.status(404).json({ message: "withdrawal not found" });
    res.json({
      id: `wd_${tx.id}`,
      amount: tx.amount.toString(),
      currency: tx.currency,
      address: tx.destinationAddress,
      order_id: tx.orderId,
      status: tx.status,
      tx_hash: tx.txHash || null,
      confirmations: tx.confirmations,
      fees: tx.fees?.toString() ?? "0",
      type: tx.type,
    });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

  