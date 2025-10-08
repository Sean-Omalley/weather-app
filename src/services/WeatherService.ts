import { API_KEY, BASE_URL } from '../config';

export interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
    pressure: number;
  };
  weather: {
    description: string;
    icon: string;
    main: string;
  }[];
  wind: {
    speed: number;
  };
  sys: {
    country: string;
  };
}

export const fetchWeather = async (city: string): Promise<WeatherData> => {
  const url = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=imperial`;
  console.log('🔍 Fetching weather for:', city);
  console.log('🌐 API URL:', url.replace(API_KEY, 'API_KEY_HIDDEN'));
  
  try {
    const response = await fetch(url);
    console.log('📡 Response status:', response.status, response.statusText);
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ API Error:', errorData);
      throw {
        response: {
          status: response.status,
          data: errorData
        }
      };
    }
    
    const data = await response.json();
    console.log('✅ Weather data received:', data);
    return data;
  } catch (error: any) {
    console.error('❌ Error fetching weather data:', error);
    throw error;
  }
};
