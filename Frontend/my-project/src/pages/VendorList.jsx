import React, { useEffect, useState } from "react";
import { getVendors } from "../api/vendors";

export default function VendorList() {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const { data } = await getVendors();
      setVendors(data.vendors || []);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Vendors</h1>

      <div className="space-y-4">
        {vendors.map((v) => (
          <div
            key={v._id}
            className="bg-white p-4 shadow rounded-lg flex justify-between"
          >
            <span>{v.name}</span>
            <span className="font-bold text-blue-600">{v.score || "--"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
