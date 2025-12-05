import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { compareRFP } from "../api/rfp";

export default function ProposalComparePage() {
  const { id } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    async function load() {
      const { data } = await compareRFP(id);
      setResult(data);
    }
    load();
  }, [id]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Proposal Comparison for RFP #{id}
      </h1>

      {!result && <p>Loading...</p>}

      {result && (
        <pre className="bg-gray-200 p-4 rounded">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
