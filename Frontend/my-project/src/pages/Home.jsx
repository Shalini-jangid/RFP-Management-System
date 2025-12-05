import React, { useEffect, useState } from "react";
import { getRFPs } from "../api/rfp";
import RFPCard from "../components/RFPCard";

export default function Home() {
  const [rfps, setRFPs] = useState([]);

  useEffect(() => {
    async function fetchRFPs() {
      const { data } = await getRFPs();
      setRFPs(data.rfps || []);
    }
    fetchRFPs();
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">AI RFP Management</h1>
      <p className="text-gray-600 mb-4">Your active RFPs:</p>

      <div className="space-y-4">
        {rfps.length === 0 && (
          <p className="text-gray-500">No RFPs found. Create one!</p>
        )}

        {rfps.map((rfp) => (
          <RFPCard key={rfp._id} rfp={rfp} />
        ))}
      </div>
    </div>
  );
}
