import React from "react";
import { Link } from "react-router-dom";

export default function RFPCard({ rfp }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
      <div>
        <h3 className="text-xl font-bold text-gray-800">{rfp.title}</h3>
        <p className="text-gray-500 text-sm">
          {rfp.requirements?.slice(0, 80)}...
        </p>
      </div>

      <Link
        to={`/rfp/${rfp._id}/compare`}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Compare
      </Link>
    </div>
  );
}
