import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Real-time updates via SSE
export const eventSource = new EventSource('http://localhost:5000/api/events');

export const subscribeToUpdates = (callback) => {
  eventSource.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      callback(data);
    } catch (e) {
      console.error('SSE parse error', e);
    }
  };
};


export const createTicket = (data) => API.post("/create-ticket", data);

export const verifyTicket = (data) => API.post("/verify-ticket", data);

export const getLedger = () => API.get("/ledger");