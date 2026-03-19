import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

import ticketRoutes from "./routes/ticketRoutes.js";
import verifyRoutes from "./routes/verifyRoutes.js";

const app = express();

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

/* ---------------- ROUTES ---------------- */

app.use("/api", ticketRoutes);
app.use("/api", verifyRoutes);






/* ---------------- REAL TIME EVENTS ---------------- */
/* Dashboard listens to this */

app.get("/api/events", (req, res) => {

  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
    "Access-Control-Allow-Origin": "*"
  });

  const sendUpdate = () => {
    try {
      const blockchain = JSON.parse(
        fs.readFileSync("./data/blockchain.json", "utf8")
      );

      res.write(`data: ${JSON.stringify({
        blockchain: blockchain.blocks || blockchain
      })}\n\n`);

    } catch (error) {
      console.error("SSE error:", error);
    }
  };

  // send initial update
  sendUpdate();

  // heartbeat every 2 sec
  const interval = setInterval(sendUpdate, 2000);

  req.on("close", () => {
    clearInterval(interval);
    res.end();
  });

});


/* ---------------- START SERVER ---------------- */

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});