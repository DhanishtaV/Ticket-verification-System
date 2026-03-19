import { getBlockchain } from "../services/blockchainService.js";

export const getLedger = (req, res) => {

  const chain = getBlockchain();

  res.json({
    totalBlocks: chain.length,
    blockchain: chain
  });

};