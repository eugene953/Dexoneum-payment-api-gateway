"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const walletController_1 = require("../controllers/walletController");
const router = (0, express_1.Router)();
router.post("/addresses", walletController_1.generateWallet);
exports.default = router;
//# sourceMappingURL=walletRoutes.js.map