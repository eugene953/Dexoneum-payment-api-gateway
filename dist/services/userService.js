"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUserService = exports.registerUserService = void 0;
const userController_1 = require("../controllers/userController");
const registerUserService = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Missing fields' });
    }
    try {
        const { user, token } = await (0, userController_1.createUserController)(name, email, password);
        res.status(201).json({
            message: 'User created successfully',
            user: { id: user.id, name: user.name, email: user.email },
            token,
        });
    }
    catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
exports.registerUserService = registerUserService;
const loginUserService = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }
    try {
        const { user, token } = await (0, userController_1.loginController)(email, password);
        res.json({
            message: 'Login successful',
            user: { id: user.id, name: user.name, email: user.email },
            token,
        });
    }
    catch (error) {
        console.error('Login error:', error);
        res.status(401).json({ message: error instanceof Error ? error.message : 'Invalid credentials' });
    }
};
exports.loginUserService = loginUserService;
//# sourceMappingURL=userService.js.map