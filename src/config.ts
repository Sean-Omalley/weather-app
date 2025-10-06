// Replace with your OpenWeatherMap API key (get one at https://openweathermap.org/api)
// For development: Add your API key here
// For production: Use environment variables
export const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE';
export const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Default city to show on load
export const DEFAULT_CITY = 'London';
