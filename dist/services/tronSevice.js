"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateDepositAddress = void 0;
const tronweb_1 = __importDefault(require("tronweb"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const tronWeb = new tronweb_1.default(process.env['TRON_FULLNODE'], process.env['TRON_SOLIDITYNODE'], process.env['TRON_EVENTSERVER'], process.env['TRON_PRIVATE_KEY']);
const generateDepositAddress = async () => {
    const account = await tronWeb.createAccount();
    return account.address.base58;
};
exports.generateDepositAddress = generateDepositAddress;
//# sourceMappingURL=tronSevice.js.map