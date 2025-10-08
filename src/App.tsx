import { useState, useEffect } from 'react';
import { fetchWeather, type WeatherData } from './services/WeatherService';
import { DEFAULT_CITY } from './config';

function WeatherApp() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);

  const getWeather = async (cityName: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchWeather(cityName);
      setWeather(data);
      setCity(data.name);
    } catch (err: any) {
      console.error('Error in getWeather:', err);
      
      let errorMessage = 'Failed to fetch weather data. ';
      if (err.response?.status === 401) {
        errorMessage = 'Invalid API key. Please check your API key in config.ts';
      } else if (err.response?.status === 404) {
        errorMessage = 'City not found. Please try another city name.';
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else {
        errorMessage += 'Please check console for details.';
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getWeather(city);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      getWeather(search.trim());
      setSearch('');
    }
  };

  if (loading && !weather) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-blue-700 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex flex-col gap-8">
          <h1 className="text-5xl font-bold text-white text-center mb-8">
            Weather App
          </h1>
          
          <form onSubmit={handleSearch} className="w-full max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Enter city name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                Search
              </button>
            </div>
          </form>

          {error && (
            <div className="bg-red-500/20 border border-red-500 text-white px-4 py-3 rounded-lg text-center">
              {error}
            </div>
          )}

          {weather && (
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-xl shadow-2xl">
              <div className="flex flex-col items-center gap-4">
                <h2 className="text-3xl font-bold text-white">
                  {weather.name}, {weather.sys.country}
                </h2>
                <div className="flex items-center gap-2">
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt={weather.weather[0].description}
                    className="w-24 h-24"
                  />
                  <span className="text-6xl font-bold text-white">
                    {Math.round(weather.main.temp)}°F
                  </span>
                </div>
                <p className="text-2xl text-white capitalize">
                  {weather.weather[0].description}
                </p>
                <div className="flex gap-8 mt-4">
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-white/80">Humidity</span>
                    <span className="text-xl font-bold text-white">
                      {weather.main.humidity}%
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-white/80">Wind</span>
                    <span className="text-xl font-bold text-white">
                      {Math.round(weather.wind.speed * 3.6)} km/h
                    </span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-white/80">Pressure</span>
                    <span className="text-xl font-bold text-white">
                      {weather.main.pressure} hPa
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WeatherApp;
