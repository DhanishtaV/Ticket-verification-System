import crypto from "crypto";
import { getBlockchain } from "../services/blockchainService.js";

function createHash(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

export const verifyTicket = (req, res) => {
  try {
    const { ticketID, deviceFingerprint, dynamicToken } = req.body;

    const blockchain = getBlockchain();
    loadBlockchain();
    const block = blockchain.find((b) => b.ticketID === ticketID);

    if (!block) {
      return res.status(404).json({
        valid: false,
        message: "Ticket not found",
      });
    }

    if (block.used) {
      return res.status(400).json({
        valid: false,
        message: "Ticket already used",
      });
    }

    if (block.deviceFingerprint !== deviceFingerprint) {
      return res.status(400).json({
        valid: false,
        message: `Device fingerprint mismatch. Expected: ${block.deviceFingerprint.slice(0,12)}..., Got: ${deviceFingerprint.slice(0,12)}...`
      });
    }

    if (block.dynamicToken !== dynamicToken) {
      return res.status(400).json({
        valid: false,
        message: "Invalid QR token",
      });
    }

    const recalculatedHash = createHash(
      block.ticketID + block.owner + block.timestamp + block.previousHash
    );

    if (recalculatedHash !== block.hash) {
      return res.status(400).json({
        valid: false,
        message: "Blockchain integrity failed",
      });
    }

    block.used = true;

    // Persist the modified blockchain
    const { saveBlockchain } = require('../services/blockchainService.js');
    saveBlockchain();

    res.json({
      valid: true,
      message: "Ticket verified successfully!",
      ticket: block.ticketID
    });

  } catch (error) {
    res.status(500).json({
      valid: false,
      message: "Verification failed",
    });
  }
};