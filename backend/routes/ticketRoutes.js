import express from "express";
import { createTicket } from "../controllers/ticketController.js";
import { verifyTicket } from "../controllers/verifyController.js";
import { getLedger } from "../controllers/ledgerController.js";

const router = express.Router();

router.post("/create-ticket", createTicket);
router.post("/verify-ticket", verifyTicket);
router.get("/ledger", getLedger);

export default router;