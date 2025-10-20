/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>This is Prem React</h1>
      {/*
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a> 
      </header> }
    </div>
  );
}

export default App;

// App.jsx
import { useState } from "react";
import WeatherPage from "./pages/WeatherPage";

export default function App() {
  const cities = ["Rio de Janeiro", "Beijing", "Los Angeles"];
  const [selectedCity, setSelectedCity] = useState(cities[0]);

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Weather App</h1>
      <div className="flex gap-3 mb-6">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => setSelectedCity(city)}
            className={`px-4 py-2 rounded-lg ${
              selectedCity === city
                ? "bg-blue-600 text-white"
                : "bg-white text-blue-600 border border-blue-600"
            }`}
          >
            {city}
          </button>
        ))}
      </div>
      <WeatherPage city={selectedCity} />
    </div>
  );
}
*/
import React, { useState, useEffect } from "react";

const API_KEY = "482944e26d320a80bd5e4f23b3de7d1f";

const cities = ["Rio de Janeiro", "Beijing", "Los Angeles"];

function App() {
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchWeather(city) {
    setLoading(true);
    try {
      // 1. Get city coordinates
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
      );
      const geo = await geoRes.json();
      const { lat, lon } = geo[0];

      // 2. Get current weather
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const weatherData = await weatherRes.json();

      // 3. Get forecast (next hours and days)
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();

      setWeather(weatherData);
      setForecast(forecastData);
    } catch (error) {
      console.error("Error fetching weather:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeather(selectedCity);
  }, [selectedCity]);

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center", padding: 20 }}>
      <h1>Simple Weather App</h1>

      {/* Tabs */}
      <div style={{ marginBottom: 20 }}>
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => setSelectedCity(city)}
            style={{
              margin: "0 5px",
              padding: "10px 20px",
              borderRadius: "5px",
              border: selectedCity === city ? "2px solid blue" : "1px solid gray",
              backgroundColor: selectedCity === city ? "#e0f0ff" : "white",
              cursor: "pointer",
            }}
          >
            {city}
          </button>
        ))}
      </div>

      <button onClick={() => fetchWeather(selectedCity)}>🔄 Refresh</button>

      {loading ? (
        <p>Loading weather...</p>
      ) : (
        <>
          {/* Current Weather */}
          {weather && (
            <div style={{ marginTop: 20 }}>
              <h2>{weather.name}</h2>
              <img
                alt="icon"
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              />
              <p style={{ fontSize: 24 }}>
                {Math.round(weather.main.temp)}°C - {weather.weather[0].description}
              </p>
            </div>
          )}

          {/* Forecast for next hours */}
          {forecast && (
            <div style={{ marginTop: 30 }}>
              <h3>Next Hours</h3>
              <div style={{ display: "flex", justifyContent: "center", overflowX: "auto" }}>
                {forecast.list.slice(0, 8).map((f) => (
                  <div
                    key={f.dt}
                    style={{
                      padding: 10,
                      margin: 5,
                      border: "1px solid #ccc",
                      borderRadius: 8,
                      width: 70,
                    }}
                  >
                    <p>{new Date(f.dt_txt).getHours()}:00</p>
                    <img
                      alt=""
                      src={`https://openweathermap.org/img/wn/${f.weather[0].icon}.png`}
                    />
                    <p>{Math.round(f.main.temp)}°C</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Forecast for next days */}
          {forecast && (
            <div style={{ marginTop: 30 }}>
              <h3>Next 5 Days</h3>
              {Object.values(
                forecast.list.reduce((acc, f) => {
                  const day = f.dt_txt.split(" ")[0];
                  if (!acc[day]) acc[day] = [];
                  acc[day].push(f);
                  return acc;
                }, {})
              )
                .slice(0, 5)
                .map((dayList, idx) => {
                  const avg =
                    dayList.reduce((a, b) => a + b.main.temp, 0) / dayList.length;
                  const icon = dayList[0].weather[0].icon;
                  const day = dayList[0].dt_txt.split(" ")[0];
                  return (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        margin: "5px auto",
                        border: "1px solid #ccc",
                        borderRadius: 8,
                        width: 250,
                        padding: 5,
                      }}
                    >
                      <span style={{ flex: 1 }}>{day}</span>
                      <img
                        alt=""
                        src={`https://openweathermap.org/img/wn/${icon}.png`}
                        style={{ width: 40 }}
                      />
                      <span style={{ flex: 1 }}>{Math.round(avg)}°C</span>
                    </div>
                  );
                })}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;

