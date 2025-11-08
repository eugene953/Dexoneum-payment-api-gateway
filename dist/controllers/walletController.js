"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateWallet = void 0;
const walletService_1 = require("../services/walletService");
const generateWallet = async (req, res) => {
    try {
        const account = await (0, walletService_1.createWallet)();
        // DO NOT return private key in production APIs! 
        // Only for testing
        res.json({
            address: account.address.base58,
            privateKey: account.privateKey,
        });
    }
    catch (error) {
        console.error("Wallet creation error:", error);
        res.status(500).json({ error: "Failed to create wallet" });
    }
};
exports.generateWallet = generateWallet;
//# sourceMappingURL=walletController.js.map