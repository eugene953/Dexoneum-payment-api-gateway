"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createWallet = void 0;
const tronweb_1 = __importDefault(require("tronweb"));
const tronWeb = new tronweb_1.default({
    fullHost: "https://api.shasta.trongrid.io",
});
const createWallet = async () => {
    // Create new wallet
    const account = await tronWeb.createAccount();
    console.log("Wallet created:");
    console.log("Address (Base58):", account.address.base58);
    console.log("Address (Hex):", account.address.hex);
    console.log("Private Key:", account.privateKey);
    return account;
};
exports.createWallet = createWallet;
//# sourceMappingURL=walletService.js.map