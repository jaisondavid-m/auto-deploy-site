import React, { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:8080/api")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Failed to connect backend"));
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center px-4">
      <div className="bg-gray-800 shadow-2xl rounded-2xl p-10 w-full max-w-md text-center border border-gray-700">
        <h1 className="text-3xl font-bold mb-4 text-blue-400">
          React + Go Gin
        </h1>

        <p className="text-lg text-gray-300 mb-6">
          Backend Response:
        </p>

        <div className="bg-gray-700 rounded-xl py-3 px-4 text-green-400 font-semibold">
          {message}
        </div>
      </div>
    </div>
  );
}

export default App;