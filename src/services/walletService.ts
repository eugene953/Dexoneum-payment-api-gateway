import prisma from "../config/prismaClient";
import { createTronAccount } from "./tronService";
import { encryptJson } from "../utils/encryption";
import { log } from "../utils/logger";

/**
 * Create a new internal wallet record 
 * returns { wallet, privateKey (plaintext) }
 */
export const createWallet = async (currency: "TRX" | "USDT") => {
  const account = await createTronAccount();
  const encryptedKeys = encryptJson({ privateKey: account.privateKey, publicKey: account.publicKey });
  const wallet = await prisma.wallet.create({
    data: {
      address: account.address.base58,
      currency,
      usdtBalance: "0",
      trxBalance: "0",
    },
  });
  // store keys in an Address record? per model keys are in Address.
  // We return keys to the caller (persist securely in KMS or manual storage)
  log.info("wallet created", wallet.address);
  return { wallet, privateKey: account.privateKey, encryptedKeys };
};


//get wallet by id or choose one by currency
export const findWalletByCurrency = async (currency: "TRX" | "USDT") => {
  const w = await prisma.wallet.findFirst({ where: { currency } });
  if (!w) throw new Error("No wallet for currency " + currency);
  return w;
};
