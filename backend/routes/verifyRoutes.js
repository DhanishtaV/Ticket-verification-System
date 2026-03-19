import express from "express";
import { verifyTicket } from "../controllers/verifyController.js";

const router = express.Router();

router.post("/verify-ticket", verifyTicket);

export default router;
