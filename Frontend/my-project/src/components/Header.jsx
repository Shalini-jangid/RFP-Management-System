import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const linkClass =
    "text-gray-700 hover:text-blue-600 font-medium transition";

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-bold text-blue-600">
          AI RFP
        </NavLink>

        <nav className="flex space-x-6">
          <NavLink className={linkClass} to="/rfp/create">
            Create RFP
          </NavLink>
          <NavLink className={linkClass} to="/rfp">
            All RFPs
          </NavLink>
          <NavLink className={linkClass} to="/vendors">
            Vendors
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
