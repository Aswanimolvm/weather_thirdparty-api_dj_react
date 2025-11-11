import React from "react";

const WeatherCard = ({ data }) => {
  const { city, temperature, humidity, condition, icon } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="card">
      <h2>{city}</h2>
      <img src={iconUrl} alt="Weather Icon" />
      <p>{condition.toUpperCase()}</p>
      <p>🌡 Temperature: {temperature} °C</p>
      <p>💧 Humidity: {humidity}%</p>
    </div>
  );
};

export default WeatherCard;
