export const verifyFingerprint = (storedFingerprint, incomingFingerprint) => {
  if (storedFingerprint !== incomingFingerprint) {
    return false;
  }
  return true;
};