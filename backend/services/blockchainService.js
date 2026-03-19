import fs from 'fs';
import path from 'path';

const BLOCKCHAIN_PATH = path.join(process.cwd(), '..', 'backend/data/blockchain.json');

let blockchain = [];

const loadBlockchain = () => {
  try {
    const data = fs.readFileSync(BLOCKCHAIN_PATH, 'utf8');
    blockchain = JSON.parse(data).blocks || [];
  } catch (error) {
    blockchain = [];
  }
};

const saveBlockchain = () => {
  fs.writeFileSync(BLOCKCHAIN_PATH, JSON.stringify({ blocks: blockchain }, null, 2));
};

export const addBlock = (block) => {
  blockchain.push(block);
  saveBlockchain();
};

export const getBlockchain = () => {
  loadBlockchain();
  return blockchain;
};

loadBlockchain(); // Initialize on module load

export const getFullBlockchain = () => {
  loadBlockchain();
  return { blocks: blockchain };
};
