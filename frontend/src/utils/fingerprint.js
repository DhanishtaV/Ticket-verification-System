export const generateDeviceFingerprint = async () => {
  // Collect basic browser/device fingerprint points
  const points = {
    userAgent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    vendor: navigator.vendor,
    hardwareConcurrency: navigator.hardwareConcurrency || 1,
    deviceMemory: navigator.deviceMemory || 'unknown',
    screenRes: `${window.screen.width}x${window.screen.height}`,
    colorDepth: window.screen.colorDepth,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };

  // Convert the points into a predictable string
  const fingerprintString = Object.values(points).join('|');

  // We could use Crypto API to hash this down to a consistent string signature
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(fingerprintString);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    // Return a prefix plus a portion of the hash
    return {
      hash: `DEVICE_${hashHex.substring(0, 16)}`,
      details: points
    };
  } catch (error) {
    // Fallback if Crypto API is unavailable in older contexts
    console.warn("SubtleCrypto not available for fingerprinting. Using raw string encode.");
    return {
      hash: `DEVICE_FALLBACK_${btoa(fingerprintString).substring(0, 32)}`,
      details: points
    };
  }
};
