import React, { useState } from "react";
import axios from "axios";
import WeatherCard from "./WeatherCard";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/weather/?city=${city}`);
      setWeather(res.data);
      setError("");
    } catch {
      setError("City not found");
      setWeather(null);
    }
  };

  return (
    <div className="container">
      <h1>🌤 Weather Dashboard</h1>
      <div className="input-section">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={fetchWeather}>Search</button>
      </div>
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;
