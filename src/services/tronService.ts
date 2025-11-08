import TronWeb from "tronweb";
import { config } from "../config/config";

export const tronWeb = new TronWeb(
  config.tronFullNode,
  config.tronSolidityNode,
  config.tronEventServer,
  config.tronSystemPrivateKey
);

// helper: generate account (address + private key)
export const createTronAccount = async () => {
  return tronWeb.createAccount(); 
};

export const getTrxBalance = async (address: string) => {
  
  const balSun = await tronWeb.trx.getBalance(address);

  return (Number(balSun) / 1_000_000).toString();
};

// helper: read TRC20 (USDT) token balance
export const getTrc20Balance = async (address: string, tokenContract = config.trc20UsdtContract) => {
  const contract = await tronWeb.contract().at(tokenContract);
  const balance = await contract.balanceOf(address).call();

  const decs = await contract.decimals().call().catch(()=>6);
 
  const val = BigInt(balance.toString());
  const denom = BigInt(10) ** BigInt(decs);
  const integer = val / denom;
  const fraction = val % denom;
  const fracStr = fraction.toString().padStart(Number(decs), "0").replace(/0+$/,"");
  return fracStr ? `${integer.toString()}.${fracStr}` : integer.toString();
};

// helper: send TRX (used to activate addresses)
export const sendTrx = async (to: string, amountTrx: number) => {
   console.log(`Sending ${amountTrx} TRX to address: ${to}`);
  
   const tx = await tronWeb.trx.sendTransaction(to, Math.round(amountTrx * 1_000_000));
   console.log(`From address: ${await tronWeb.defaultAddress.base58}`);

  return tx;
};

// helper: send TRC20 token from system account (must have TRX for bandwidth)
export const sendTrc20 = async (to: string, amountStr: string, tokenContract = config.trc20UsdtContract) => {
  const contract = await tronWeb.contract().at(tokenContract);
  const decimals = await contract.decimals().call().catch(()=>6);
  const parts = amountStr.split(".");
  const whole = BigInt(parts[0] || "0");
  const frac = parts[1] ? parts[1].padEnd(Number(decimals), "0").slice(0, Number(decimals)) : "0".repeat(Number(decimals));
  const intAmount = whole * (BigInt(10)**BigInt(decimals)) + BigInt(frac);
  const tx = await contract.transfer(to, intAmount.toString()).send();
  return tx; // transaction object or txid depending on tronweb version
};

