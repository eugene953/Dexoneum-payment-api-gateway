import prisma from "../config/prismaClient";
import { Prisma } from "@prisma/client";
import { sendTrc20, sendTrx, tronWeb } from "./tronService";
import { log } from "../utils/logger";
import { config } from "../config/config";
import { toDecimal } from "../utils/helperType";

/**
  Create withdrawal (in DB) with status pending. 
 */
export const requestWithdrawal = async ( amount: string, destination: string, orderId?: string) => {

const currency: "USDT" | "TRX" = "USDT"

  const tx = await prisma.transaction.create({
    data: {
      confirmations: 0,
      txHash: null,
      amount: toDecimal(amount),
      type: "withdrawal",
      currency,
      sourceAddress: "", 
      destinationAddress: destination,
      status: "pending",
     orderId: orderId ?? null,
      amountReceived: toDecimal(0),
     extras: {} as Prisma.InputJsonValue,
      fees:toDecimal(0),
    },
  });
  return {
     id: `wd_${tx.id}`,
     amount: tx.amount.toDecimalPlaces(),
     currency: tx.currency,
    address: tx.destinationAddress,
     order_id: tx.orderId,
    status: tx.status,
        tx_hash: tx.txHash || null,
        confirmations: tx.confirmations,
        fees: tx.fees?.toDecimalPlaces(),
        type: tx.type,
  };
}
  


 export const executeWithdrawal = async (internalTxId: number) => {
  const txRow = await prisma.transaction.findUnique({ where: { id: internalTxId } });
  if (!txRow) throw new Error("Withdrawal not found");

 const amountStr = txRow.amount.toString(); 

  let result: any;
  try {
    if (txRow.currency === "TRX") {
      // send TRX
      result = await sendTrx(txRow.destinationAddress, Number(txRow.amount));
    } else {
      // send USDT TRC20
      result = await sendTrc20(txRow.destinationAddress, amountStr, config.trc20UsdtContract);
    }
    // update tx row
    await prisma.transaction.update({
      where: { id: internalTxId },
      data: {
        txHash: result.txid || result,
        status: "broadcast",
      },
    });
    log.info("Withdrawal broadcasted", result);
    return result;
  } catch (err) {
    await prisma.transaction.update({ where: { id: internalTxId }, data: { status: "failed" } });
    log.error("Withdrawal failed", err);
    throw err;
  }
};