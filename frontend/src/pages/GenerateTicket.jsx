import { useState, useRef } from "react";
import { createTicket } from "../services/api";
import { generateDeviceFingerprint } from "../utils/fingerprint";
import { QRCodeCanvas } from "qrcode.react";

export default function GenerateTicket() {
  const [owner, setOwner] = useState("");
  const [eventType, setEventType] = useState("Tech Conference 2026");
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fpDetails, setFpDetails] = useState(null);
  const qrRef = useRef();

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!owner) return;

    try {
      setLoading(true);
      const { hash: deviceFingerprint, details } = await generateDeviceFingerprint();
      setFpDetails(details);
      
      const res = await createTicket({
        owner,
        deviceFingerprint,
        eventType,
        fpDetails: details
      });
      
      setTicket(res.data.ticket);
    } catch (error) {
      console.error("Error generating ticket:", error);
      alert("Ticket generation failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `ticket-${ticket.ticketID.substring(0,8)}.png`;
      link.href = url;
      link.click();
    }
  };

  return (
    <div className="page-container flex-center">
      <div className="flex-col" style={{ width: '100%', maxWidth: '800px', gap: '2rem' }}>
        
        <div className="glass-card slide-up w-full text-center">
          <h2 className="gradient-text text-4xl mb-4">Generate Event Ticket</h2>
          <p className="subtitle" style={{marginBottom: '1.5rem'}}>Enter the attendee name to generate a dynamic, secure QR ticket.</p>
          
          <form onSubmit={handleGenerate} className="flex-col form-container" style={{maxWidth: '400px', margin: '0 auto'}}>
            <div className="input-group">
              <label>Attendee Name</label>
              <input
                type="text"
                className="premium-input"
                placeholder="e.g. Jane Doe"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                required
              />
            </div>
            
            <div className="input-group mt-2">
              <label>Event Type</label>
              <select 
                className="premium-input" 
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                style={{ appearance: 'none' }}
              >
                <option value="Tech Conference 2026">Tech Conference 2026</option>
                <option value="Music Festival VIP">Music Festival VIP</option>
                <option value="Developer Meetup">Developer Meetup</option>
                <option value="Private Workshop">Private Workshop</option>
              </select>
            </div>
            
            <button type="submit" className="btn btn-primary mt-4" disabled={loading}>
              {loading ? "Generating Secure Ticket..." : "Generate Ticket"}
            </button>
          </form>
        </div>

        {ticket && (
          <div className="ticket-card fade-in">
            <div className="ticket-header">
              <h3>VIP Access Pass</h3>
              <p className="ticket-id">ID: {ticket.ticketID.substring(0, 12)}...</p>
            </div>
            <div className="ticket-body">
              <div className="ticket-info">
                <p className="label">Attendee</p>
                <p className="value">{owner}</p>
                <p className="label mt-2">Event</p>
                <p className="value" style={{color: '#fff'}}>{ticket.eventType || "General Admission"}</p>
                <p className="label mt-2">Status</p>
                <p className="value text-gradient-success">Valid</p>
                
                {fpDetails && (
                  <>
                    <p className="label mt-2" style={{color: '#a8b2d1', fontSize: '0.75rem', marginTop: '1rem'}}>Locked to Device:</p>
                    <p className="value" style={{fontSize: '0.8rem', color: '#64ffda'}}>
                      {fpDetails.platform} ({fpDetails.screenRes})
                    </p>
                  </>
                )}
              </div>
              <div className="ticket-qr" ref={qrRef}>
                <div style={{ background: 'white', padding: '10px', borderRadius: '8px', display: 'inline-block' }}>
                  <QRCodeCanvas
                    value={`${ticket.ticketID}|${ticket.dynamicToken}`}
                    size={160}
                    level={"H"}
                    includeMargin={false}
                  />
                </div>
                <button 
                  onClick={downloadQR} 
                  className="btn btn-secondary btn-sm mt-4"
                  type="button"
                >
                  Download QR Code
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}