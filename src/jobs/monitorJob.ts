import { tronWeb } from "../services/tronService";
import prisma from "../config/prismaClient";
import { log } from "../utils/logger";

/**
 * Polls TRON eventserver for TRC20 Transfer events to addresses in DB.
 * For production use: use websockets/event subscriptions and robust dedupe.
 */
export const monitorDeposits = async () => {
  log.info("Starting deposit monitor loop...");
  // For simplicity: get list of addresses we care about
  const addresses = await prisma.address.findMany({ where: { status: { in: ["available","in-use"] } } });
  if (!addresses.length) return;

  const addressList = addresses.map(a => a.address);
  // We will poll each address: query USDT token transfers to that address using TronWeb
  const contract = await tronWeb.contract().at(process.env['TRC20_USDT_CONTRACT']!);
  for (const addr of addressList) {
    try {
      // For TRON there isn't a simple token transfer history RPC in tronweb; you'd need a node or a provider
      // As a placeholder: call contract.balanceOf and compare with saved usdtBalance
      const balance = await contract.balanceOf(addr).call();
      const decimals = await contract.decimals().call().catch(()=>6);
      const current = (BigInt(balance.toString()) / (BigInt(10)**BigInt(decimals))).toString();
      const dbAddr = addresses.find(a=>a.address===addr)!;
      if (current !== dbAddr.usdtBalance.toString()) {
        // new incoming or changed balance: create a transaction record from external -> deposit
        const change = (Number(current) - Number(dbAddr.usdtBalance));
        if (change > 0) {
          // create transaction record (we don't have txHash here unless parsing events)
          await prisma.transaction.create({
            data: {
              confirmations: 0,
              txHash: "", 
              amount: String(change),
              type: "deposit",
              currency: "USDT",
              sourceAddress: "external",
              destinationAddress: addr,
              status: "pending",
              extras: {},
              fees: "0",
            },
          });
          log.info("Recorded deposit via balance diff for address", addr, "amount", change);
        }
        // update address balance
        await prisma.address.update({ where: { id: dbAddr.id }, data: { usdtBalance: current } });
      }
    } catch(err: any) {
      log.error("Error checking balance", addr, err);
    }
  }
};
