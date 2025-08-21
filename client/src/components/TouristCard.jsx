// TouristCard.jsx
function TouristCard({ article }) {
  return (
    <div className="flex gap-6 border-b pb-6">
      {/* รูปใหญ่ (ซ้าย) */}
      <div className="w-1/3">
        <img
          src={article.photos[0]}
          alt={article.title}
          className="w-full h-48 object-cover rounded-lg"
        />
      </div>
      

      {/* เนื้อหา (ขวา) */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Title */}
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-bold text-gray-800 hover:text-blue-500"
          >
            {article.title}
          </a>

          {/* Description */}
          <p className="text-gray-600 mt-2">
            {article.description.slice(0, 100)}...
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 ml-2"
            >
              อ่านต่อ
            </a>
          </p>
        </div>

        {/* Tags */}
        <div className="mt-3 text-sm text-gray-500">
          หมวด{" "}
          {article.tags.map((tag, index) => (
            <span key={index} className="mr-2 text-blue-600 hover:underline">
              {tag}
            </span>
          ))}
        </div>

        {/* รูปเล็ก 3 รูป */}
        <div className="flex gap-2 mt-3">
          {article.photos.slice(1, 4).map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt={`sub-${index}`}
              className="w-24 h-20 object-cover rounded-lg"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TouristCard;
