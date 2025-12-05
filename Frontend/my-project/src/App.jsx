import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import RFPCreate from "./pages/RFPCreate";
import VendorList from "./pages/VendorList";
import ProposalComparePage from "./pages/ProposalComparePage";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rfp/create" element={<RFPCreate />} />
          <Route path="/vendors" element={<VendorList />} />
          <Route path="/rfp/:id/compare" element={<ProposalComparePage />} />
        </Routes>
      </div>
    </div>
  );
}
