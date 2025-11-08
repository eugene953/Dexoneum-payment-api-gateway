"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginController = exports.createUserController = void 0;
const generateToken_1 = require("../utils/generateToken");
const prismaClient_1 = __importDefault(require("../config/prismaClient"));
const bcrypt_1 = __importDefault(require("bcrypt"));
// User Registration
const createUserController = async (name, email, password) => {
    const hashedPassword = await bcrypt_1.default.hash(password, 10);
    console.log("Original:", password);
    console.log("Hashed:", hashedPassword);
    const user = await prismaClient_1.default.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
        },
    });
    const token = (0, generateToken_1.generateToken)({ id: user.id, role: 'user' });
    console.log('Generated JWT:', token);
    return { user, token };
};
exports.createUserController = createUserController;
// login User
const loginController = async (email, password) => {
    const user = await prismaClient_1.default.user.findUnique({ where: { email } });
    if (!user) {
        throw new Error('User not found');
    }
    const isPasswordValid = await bcrypt_1.default.compare(password, user.password);
    if (!isPasswordValid) {
        throw new Error('Invalid credentials');
    }
    const token = (0, generateToken_1.generateToken)({ id: user.id, role: 'user' });
    return { user, token };
};
exports.loginController = loginController;
//# sourceMappingURL=userController.js.map