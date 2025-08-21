import React from "react";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="mb-6">
      <input
        type="text"
        placeholder="หาที่เที่ยวแล้วไปกัน ..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border-b border-gray-300 p-2 focus:outline-none focus:border-sky-500"
      />
    </div>
  );
}