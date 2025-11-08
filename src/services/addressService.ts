import prisma from "../config/prismaClient";
import { encryptJson } from "../utils/encryption";
import { config } from "../config/config";
import { log } from "../utils/logger";
import { createTronAccount, sendTrx } from "./tronService";


export const createDepositAddressForUser = async ( currency: "USDT" | "TRX" = "USDT") => {
 
  const account = await createTronAccount();

  const wallet = await prisma.wallet.findFirst({ where: { currency } });

  if (!wallet) {
    throw new Error("No internal wallet for currency " + currency);
  }

  // store address with encrypted keys
  const encrypted = encryptJson({ privateKey: account.privateKey, publicKey: account.publicKey });

  const address = await prisma.address.create({
    data: {
      status: "pending-activate",
      address: account.address.base58,
      usdtBalance: "0",
      trxBalance: "0",
      keys: encrypted,
    },
  });

  log.info("Created deposit address", address.address);

  //  activate address by sending TRX so it can pay bandwidth for TRC20 transfers
  const minTrx = Number(config.minTrxToActivate);
  try {
    await sendTrx
 (account.address.base58, minTrx);
    
    await prisma.address.update({ where: { id: address.id }, data: { status: "available" } });
    log.info("Activated address with TRX", account.address.base58);
  } catch (err) {
    log.error("Could not activate address automatically:", err);
   
  }

  return address;
};
