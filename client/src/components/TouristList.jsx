import React from "react";
import TouristCard from "./TouristCard";

export default function TouristList({ articles }) {
  if (!articles.length) {
    return <p className="text-center text-gray-500">ไม่พบข้อมูล</p>;
  }

  return (
    <div className="space-y-8">
      {articles.map((article) => (
        <TouristCard key={article.id} article={article} />
      ))}
    </div>
  );
}