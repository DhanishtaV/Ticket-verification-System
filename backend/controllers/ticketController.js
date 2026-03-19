import crypto from "crypto";
import { addBlock, getBlockchain } from "../services/blockchainService.js";

function createHash(data) {
  return crypto.createHash("sha256").update(data).digest("hex");
}

export const createTicket = (req, res) => {

  console.log("Create ticket route triggered");

  try {

    const { owner, deviceFingerprint, eventType, fpDetails } = req.body;

    const blockchain = getBlockchain();

    const ticketID = "TICKET-" + Date.now();

    const previousHash =
      blockchain.length === 0
        ? "GENESIS_BLOCK"
        : blockchain[blockchain.length - 1].hash;

    const timestamp = Date.now();

    const data = ticketID + owner + timestamp + previousHash;

    const hash = createHash(data);

    const dynamicToken = crypto.randomBytes(6).toString("hex");

    const block = {
      ticketID,
      owner,
      deviceFingerprint,
      timestamp,
      previousHash,
      hash,
      dynamicToken,
      eventType: eventType || "General Admission",
      fpDetails: fpDetails || null,
      used: false
    };

addBlock(block);

// Trigger SSE update (clients auto-refetch)
    res.status(201).json({
      message: "Ticket generated successfully",
      ticket: block
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "Ticket creation failed"
    });

  }
};