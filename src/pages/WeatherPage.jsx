// pages/WeatherPage.jsx
/*
import { useEffect, useState } from "react";

const API_KEY = "482944e26d320a80bd5e4f23b3de7d1f";

export default function WeatherPage({ city }) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchWeather() {
    setLoading(true);
    try {
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
      );
      const geo = await geoRes.json();
      const { lat, lon } = geo[0];

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );

      setWeather(await weatherRes.json());
      setForecast(await forecastRes.json());
    } catch (err) {
      console.error("Failed to fetch weather:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchWeather();
  }, [city]);

  if (loading) return <p>Loading...</p>;
  if (!weather) return <p>Failed to load data.</p>;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">{weather.name}</h2>
        <button
          onClick={fetchWeather}
          className="text-blue-600 hover:text-blue-800"
        >
          ⟳ Refresh
        </button>
      </div>
      <div className="text-center mb-6">
        <img
          alt="weather icon"
          className="mx-auto"
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        />
        <p className="text-3xl font-bold">{Math.round(weather.main.temp)}°C</p>
        <p className="capitalize text-gray-500">{weather.weather[0].description}</p>
      </div>

      <h3 className="font-semibold mb-2">Next hours</h3>
      <div className="flex overflow-x-scroll space-x-4 pb-2">
        {forecast.list.slice(0, 8).map((f) => (
          <div key={f.dt} className="flex flex-col items-center text-sm">
            <p>{new Date(f.dt_txt).getHours()}:00</p>
            <img
              src={`https://openweathermap.org/img/wn/${f.weather[0].icon}.png`}
              alt="icon"
            />
            <p>{Math.round(f.main.temp)}°C</p>
          </div>
        ))}
      </div>

      <h3 className="font-semibold mt-4 mb-2">Next days</h3>
      <div className="grid grid-cols-2 gap-3">
        {[...new Set(forecast.list.map(f => f.dt_txt.split(" ")[0]))]
          .slice(0, 5)
          .map((day) => {
            const dayData = forecast.list.filter(f => f.dt_txt.startsWith(day));
            const avgTemp = dayData.reduce((a, b) => a + b.main.temp, 0) / dayData.length;
            const icon = dayData[0].weather[0].icon;
            return (
              <div key={day} className="flex items-center justify-between bg-blue-50 p-2 rounded-lg">
                <p>{day}</p>
                <img
                  src={`https://openweathermap.org/img/wn/${icon}.png`}
                  alt="icon"
                />
                <p>{Math.round(avgTemp)}°C</p>
              </div>
            );
          })}
      </div>
    </div>
  );
} */

  import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

export default function WeatherCard({ city }) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);

  async function fetchData() {
    setLoading(true);
    try {
      // get coordinates
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
      );
      const geo = await geoRes.json();
      const { lat, lon } = geo[0];

      // current weather
      const wRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const w = await wRes.json();

      // forecast (5 day / 3 hour)
      const fRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      const f = await fRes.json();

      setWeather(w);
      setForecast(f);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [city]);

  if (loading) return <p>Loading {city} weather...</p>;
  if (!weather) return <p>Failed to load data.</p>;

  // Group forecast by day
  const days = {};
  forecast.list.forEach((f) => {
    const day = f.dt_txt.split(" ")[0];
    if (!days[day]) days[day] = [];
    days[day].push(f);
  });
  const nextDays = Object.keys(days).slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-md text-center">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">{weather.name}</h2>
        <button
          onClick={fetchData}
          className="text-blue-600 hover:text-blue-800"
          title="Refresh"
        >
          ⟳ Refresh
        </button>
      </div>

      <img
        className="mx-auto"
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt=""
      />
      <p className="text-4xl font-bold">{Math.round(weather.main.temp)}°C</p>
      <p className="capitalize text-gray-600">{weather.weather[0].description}</p>

      <h3 className="mt-6 mb-2 font-semibold">Next hours</h3>
      <div className="flex justify-center space-x-3 overflow-x-auto pb-2">
        {forecast.list.slice(0, 8).map((f) => (
          <div
            key={f.dt}
            className="bg-blue-50 p-2 rounded-xl flex flex-col items-center text-sm min-w-[70px]"
          >
            <p>{new Date(f.dt_txt).getHours()}:00</p>
            <img
              src={`https://openweathermap.org/img/wn/${f.weather[0].icon}.png`}
              alt=""
            />
            <p>{Math.round(f.main.temp)}°C</p>
          </div>
        ))}
      </div>

      <h3 className="mt-6 mb-2 font-semibold">Next days</h3>
      <div className="grid grid-cols-2 gap-2">
        {nextDays.map((day) => {
          const data = days[day];
          const avgTemp = Math.round(
            data.reduce((a, b) => a + b.main.temp, 0) / data.length
          );
          const icon = data[0].weather[0].icon;
          return (
            <div
              key={day}
              className="flex justify-between bg-blue-50 p-2 rounded-xl items-center"
            >
              <span>{day.split("-").slice(1).join("/")}</span>
              <img
                src={`https://openweathermap.org/img/wn/${icon}.png`}
                alt=""
              />
              <span>{avgTemp}°C</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

