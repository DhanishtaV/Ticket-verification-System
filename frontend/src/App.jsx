import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";

import Navbar from "./components/Navbar.jsx";

import GenerateTicket from "./pages/GenerateTicket.jsx";

import VerifyTicket from "./pages/VerifyTicket.jsx";

function App() {
  return (

    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/generate-ticket" element={<GenerateTicket />} />

        <Route path="/verify-ticket" element={<VerifyTicket />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;