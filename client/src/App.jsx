import "./App.css";
import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import TouristList from "./components/TouristList";
import axios from "axios";

function App() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");

  const fetchTrips = async (keyword = "") => {
    try {
      const res = await axios.get(
        `http://localhost:4001/trips?keywords=${keyword}`
      );
      setArticles(res.data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchTrips(search);
    }, 500);
    return () => clearTimeout(delay);
  }, [search]);

  return (
    <div className="flex flex-row  App max-w-5xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-sky-600 text-center mb-6">
        เที่ยวไหนดี
      </h1>

      <SearchBar search={search} setSearch={setSearch} />

      <TouristList articles={articles} />
    </div>
  );
}

export default App;