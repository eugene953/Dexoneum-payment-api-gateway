"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userService_1 = require("../services/userService");
const router = (0, express_1.Router)();
router.post('/register', userService_1.registerUserService);
router.post('/login', userService_1.loginUserService);
exports.default = router;
//# sourceMappingURL=userRoute.js.map