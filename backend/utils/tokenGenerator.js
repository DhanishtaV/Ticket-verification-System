import crypto from "crypto";

export const generateToken = () => {
  return crypto.randomBytes(6).toString("hex");
};