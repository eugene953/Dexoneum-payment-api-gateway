import prisma from "../config/prismaClient";
import { sendTrc20 } from "../services/tronService";
import { config } from "../config/config";
import { log } from "../utils/logger";

/**
 * Consolidate small balances from deposit Addresses to a system Wallet address
 */
export const runSweeper = async () => {
  const addresses = await prisma.address.findMany({
    where: { usdtBalance: { gt: config.sweepMinUsdt } }
  });
  if (!addresses.length) {
    log.info("No addresses with sweepable balances.");
    return;
  }

  const systemWallet = await prisma.wallet.findFirst({ where: { currency: "USDT" } });
  if (!systemWallet) throw new Error("No system wallet for USDT");

  for (const addr of addresses) {
    try {
      // convert Prisma.Decimal -> string for TRC20 transfers
      const amountStr = addr.usdtBalance.toString();

      log.info(`Sweeping ${amountStr} USDT from ${addr.address} -> ${systemWallet.address}`);

      // decrypt privateKey from addr.keys before sending
      const result = await sendTrc20(
        systemWallet.address,
        amountStr,
        config.trc20UsdtContract
      );

      // update Address and Transactions table
      await prisma.transaction.create({
        data: {
          txHash: result.txid || result,
          amount: addr.usdtBalance,
          type: "transfer",
          currency: "USDT",
          sourceAddress: addr.address,
          destinationAddress: systemWallet.address,
          status: "broadcast",
          confirmations: 0,
          amountReceived: addr.usdtBalance
        }
      });

      // reset balance on deposit address after sweep
      await prisma.address.update({
        where: { id: addr.id },
        data: { usdtBalance: 0 }
      });

      log.info(`Sweep complete: ${addr.address} -> ${systemWallet.address}`, result);

    } catch (err: any) {
      log.error(`Sweeper error for ${addr.address}`, err);
    }
  }
};
