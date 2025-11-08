import { Router } from "express";
import { createPaymentController, getPaymentController } from "../controllers/paymentController";

const router = Router();

router.post("/payment", createPaymentController);
router.get("/payment/:id", getPaymentController);

export default router;
