# Quick Setup Guide

Follow these steps to get your Weather App running:

## Step 1: Get Your API Key

1. Go to https://openweathermap.org/api
2. Click "Sign Up" (it's free!)
3. After signing up, go to your account dashboard
4. Navigate to "API keys" section
5. Copy your API key (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

## Step 2: Add Your API Key

Open the file `src/config.ts` and replace `YOUR_API_KEY` with your actual API key:

```typescript
export const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6'; // Your actual key here
```

## Step 3: Install Dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This will install all required packages (React, TypeScript, Tailwind CSS, Axios, etc.)

## Step 4: Start the Development Server

```bash
npm run dev
```

The app will start and you'll see output like:
```
VITE v7.x.x  ready in XXX ms
➜  Local:   http://localhost:5173/
```

## Step 5: Open in Browser

Click the link or open your browser and go to:
```
http://localhost:5173
```

## That's It! 🎉

You should now see your Weather App running with weather data for London (the default city).

## Next Steps

- Try searching for different cities
- Customize the default city in `src/config.ts`
- Modify the styling in `src/App.tsx` using Tailwind CSS classes

## Troubleshooting

### "Failed to fetch weather data"
- Make sure your API key is correct
- New API keys can take 10-15 minutes to activate
- Check your internet connection

### Port 5173 already in use
- Stop any other Vite apps running
- Or Vite will automatically use a different port (like 5174)

### TypeScript errors
- Make sure all dependencies are installed: `npm install`
- Try restarting your code editor

## Need Help?

Check the main README.md for more detailed information and troubleshooting tips.
