# Weather App

A modern, responsive weather application built with React, TypeScript, Vite, and Tailwind CSS. This app fetches real-time weather data from the OpenWeatherMap API and displays it in a beautiful, user-friendly interface.

## 🎓 Class Project Information

**Project Type:** Web Application with API Integration  
**Framework:** React 19 + TypeScript + Vite  
**API Used:** OpenWeatherMap REST API  
**Live Demo:** Run locally with `npm run dev` after setup

**Note to Instructor:** To run this project, you'll need to obtain a free API key from [OpenWeatherMap](https://openweathermap.org/api) and add it to a `.env` file (see setup instructions below).

## Features

- 🌤️ **Real-time Weather Data**: Fetches current weather information from OpenWeatherMap API
- 🔍 **City Search**: Search for weather by city name
- 📊 **Detailed Information**: Displays temperature, weather conditions, humidity, wind speed, and pressure
- 🎨 **Modern UI**: Beautiful gradient background with glassmorphism effects
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds
- 🎯 **TypeScript**: Fully typed for better development experience

## Technologies Used

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API requests
- **OpenWeatherMap API** - Weather data provider

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenWeatherMap API key (free tier available)

## Setup Instructions

### 1. Get an API Key

1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to your API keys section
4. Copy your API key

### 2. Install Dependencies

```bash
cd C:\Users\seano\CascadeProjects\weather-app
npm install
```

### 3. Configure API Key

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Then edit `.env` and add your OpenWeatherMap API key:

```
VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
```

**Note:** The `.env` file is gitignored for security. Never commit your API key!

### 4. Run the Application

```bash
npm run dev
```

The app will start on `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Project Structure

```
weather-app/
├── src/
│   ├── services/
│   │   └── WeatherService.ts    # API service layer
│   ├── App.tsx                  # Main application component
│   ├── config.ts                # Configuration (API key, etc.)
│   ├── index.css                # Tailwind CSS imports
│   └── main.tsx                 # Application entry point
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── vite.config.ts               # Vite configuration
```

## How to Use

1. **Default View**: The app loads with weather data for London by default
2. **Search**: Enter any city name in the search bar and click "Search"
3. **View Details**: See current temperature, weather description, humidity, wind speed, and atmospheric pressure

## API Integration

The app uses the OpenWeatherMap Current Weather Data API:

- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Parameters**:
  - `q`: City name
  - `appid`: Your API key
  - `units`: metric (for Celsius)

## Features Breakdown

### Weather Service (`src/services/WeatherService.ts`)
- Handles all API calls to OpenWeatherMap
- Provides TypeScript interfaces for type safety
- Error handling for failed requests

### Main App Component (`src/App.tsx`)
- State management for weather data, loading, and errors
- Search functionality with form handling
- Responsive UI with Tailwind CSS
- Loading spinner during data fetch
- Error messages for failed requests

### Configuration (`src/config.ts`)
- Centralized API configuration
- Easy to modify default city and API settings

## Customization

### Change Default City
Edit `src/config.ts`:
```typescript
export const DEFAULT_CITY = 'New York'; // Change to your preferred city
```

### Modify Styling
The app uses Tailwind CSS. You can customize colors, spacing, and more in the component classes or extend the theme in `tailwind.config.js`.

## Troubleshooting

### API Key Issues
- Ensure your API key is valid and active
- New API keys may take a few minutes to activate
- Check that you haven't exceeded the free tier rate limits

### City Not Found
- Verify the city name spelling
- Try using the full city name
- Some cities may require the country code (e.g., "London,UK")

## License

MIT License - feel free to use this project for learning or personal use.

## Acknowledgments

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons from OpenWeatherMap's icon set
