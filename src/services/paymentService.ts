import prisma from "../config/prismaClient";
import { createDepositAddressForUser } from "./addressService";

/**
 * Create a payment request. Workflow:
 * 1. create Address (if one not provided)
 * 2. create Transaction row (type=deposit) as payment
 */
export const createPayment = async ( amount: string, orderId: string) => {
  // Create or reuse an available address for user. 
  
  const currency = "USDT"; 
  
  const address = await createDepositAddressForUser(currency);

  // create a transaction record representing the payment (pending)
  const tx = await prisma.transaction.create({
    data: {
      confirmations: 0,
      txHash: null,
      amount,
      type: "deposit",
      currency,
      sourceAddress: "", // unknown until incoming tx
      destinationAddress: address.address,
      status: "pending",
      orderId,
      amountReceived: "0",
      extras: {},
      fees: "0",
    },
  });

  return {
    id: `pay_${tx.id}`,
    amount,
    currency,
    address: address.address,
    order_id: orderId,
    status: tx.status,
    amount_received: "0",
    tx_hash: null,
    confirmations: 0,
    fees: "0",
    type: "deposit",
  };
};



export const getPayment = async (internalTxId: number) => {
  const tx = await prisma.transaction.findUnique({ where: { id: internalTxId } });
  if (!tx) throw new Error("Payment not found");
  return {
    id: `pay_${tx.id}`,
    amount: tx.amount.toString(),
    currency: tx.currency,
    address: tx.destinationAddress,
    order_id: tx.orderId,
    status: tx.status,
    amount_received: tx.amountReceived?.toString() ?? "0",
    tx_hash: tx.txHash || null,
    confirmations: tx.confirmations,
    fees: tx.fees?.toString() ?? "0",
    type: tx.type,
  };
};