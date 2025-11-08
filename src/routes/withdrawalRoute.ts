import { Router } from "express";
import { createWithdrawalController  , getWithdrawalController} from "../controllers/withdrawalController";

const router = Router();

router.post("/withdraw", createWithdrawalController);
router.get("/withdraw/:id", getWithdrawalController);

export default router;
