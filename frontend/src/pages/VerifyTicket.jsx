import { useEffect, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { verifyTicket } from "../services/api";
import { generateDeviceFingerprint } from "../utils/fingerprint";

export default function VerifyTicket() {
  const [result, setResult] = useState('');
  const [scanner, setScanner] = useState(null);
  const [fileScanResult, setFileScanResult] = useState('');

  useEffect(() => {
    const html5QrCode = new Html5Qrcode("reader");
    
    const startScanner = async () => {
      const cameras = await html5QrCode.getCameras();
      if (cameras.length > 0) {
        await html5QrCode.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 300, height: 300 } },
          (decodedText) => {
            handleScan(decodedText);
          },
          undefined,
          true
        );
        setScanner(html5QrCode);
      }
    };

    startScanner();

    return () => {
      if (scanner) {
        scanner.stop().catch(console.error);
      }
    };
  }, []);

  const handleScan = async (decodedText) => {
    if (scanner) scanner.pause();
    
    const [ticketID, token] = decodedText.split('|');
    const fingerprint = await generateDeviceFingerprint();

    try {
      const res = await verifyTicket({ 
        ticketID, 
        dynamicToken: token, 
        deviceFingerprint: fingerprint.hash 
      });
      setResult(`✅ VERIFICATION SUCCESSFUL!\n${res.data.message}`);
    } catch (err) {
      setResult(`❌ ${err.response?.data?.message || 'Verification failed'}`);
    }
    
    setTimeout(() => {
      setResult('');
      if (scanner) scanner.resume();
    }, 5000);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !scanner) return;

    scanner.scanFile(file, true)
      .then(decodedText => handleScan(decodedText))
      .catch(err => setFileScanResult('Image scan failed'));
  };

  const resetResult = () => {
    setResult('');
    setFileScanResult('');
    if (scanner) scanner.resume();
  };

  return (
    <div className="page-container flex-center">
      <div className="glass-card auth-card p-8 md:p-12">
        <h1 className="hero-title text-center mb-8 text-3xl md:text-4xl gradient-text">
          Verify Ticket QR Code
        </h1>
        
        {/* Scanner */}
        <div className="scanner-section mb-12">
          <div id="reader" className="mx-auto mb-6" style={{ maxWidth: '400px' }}></div>
          
          {/* File Upload */}
          <div className="file-upload mb-6">
            <label className="btn btn-secondary w-full">
              📁 Upload QR Image
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>
        </div>

        {/* Result */}
        {(result || fileScanResult) && (
          <div className="result-card p-8 rounded-2xl shadow-2xl text-center">
            <div className={`text-2xl font-bold mb-4 ${
              result?.includes('SUCCESS') ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {result?.includes('SUCCESS') ? '✅' : '❌'}
            </div>
            <pre className="whitespace-pre-wrap text-lg mb-6">{result || fileScanResult}</pre>
            <button onClick={resetResult} className="btn btn-primary px-8 py-3">
              Scan Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
