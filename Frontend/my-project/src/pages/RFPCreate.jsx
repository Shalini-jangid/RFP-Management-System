import React, { useState } from "react";
import { createRFP } from "../api/rfp";

export default function RFPCreate() {
  const [title, setTitle] = useState("");
  const [requirements, setRequirements] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSubmit = async () => {
    if (!title || !requirements) {
      setMsg("Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const { data } = await createRFP({
        title,
        requirements,
      });

      setMsg("RFP created successfully!");
      setTitle("");
      setRequirements("");
    } catch (err) {
      setMsg("Error creating RFP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Create New RFP</h1>

      {msg && <p className="mb-4 text-blue-600">{msg}</p>}

      <div className="bg-white shadow p-6 rounded-lg space-y-4">
        <input
          type="text"
          placeholder="RFP Title"
          className="border p-3 w-full rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Enter requirements..."
          className="border p-3 w-full rounded h-40"
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create RFP"}
        </button>
      </div>
    </div>
  );
}
