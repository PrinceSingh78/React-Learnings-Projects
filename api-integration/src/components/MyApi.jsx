import React, { useEffect, useState } from "react";
import axios from "axios";

function MyApi() {
  const [Api, setApi] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  async function getData() {
    try {
      setLoading(true);
      const myapi = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      setApi(myapi.data.meals || []);
    } catch (error) {
      console.error("Error fetching API:", error);
      setApi([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, [search]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-red-100 to-yellow-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-extrabold text-red-600 mb-6 animate-bounce">
        🍽️ Our Food Items
      </h1>

      {/* Search Box */}
      <input
        type="text"
        placeholder="🔍 Search for meals..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md px-4 py-2 rounded-xl border border-red-300 shadow-md 
                   focus:outline-none focus:ring-2 focus:ring-red-400 mb-8 
                   transition-all duration-300"
      />

      {/* Loader */}
      {loading && (
        <p className="text-lg font-medium text-gray-700 animate-pulse">
          Loading meals...
        </p>
      )}

      {/* Meals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {Api.length > 0 ? (
          Api.map((items, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden 
                         transform hover:scale-105 hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={items.strMealThumb}
                alt={items.strMeal}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-bold text-gray-800 mb-2 animate-fadeIn">
                  {items.strMeal}
                </h2>
                <p className="text-sm text-gray-600">
                  Category: <span className="font-medium">{items.strCategory}</span>
                </p>
                <p className="text-sm text-gray-600">
                  Area: <span className="font-medium">{items.strArea}</span>
                </p>
              </div>
            </div>
          ))
        ) : (
          !loading && (
            <p className="col-span-full text-lg text-gray-600 animate-fadeIn">
              No meals found 😔
            </p>
          )
        )}
      </div>
    </div>
  );
}

export default MyApi;
