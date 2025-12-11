# Weather Application

A modern, responsive web-based weather application that provides real-time weather data and 5-day forecasts using the OpenWeatherMap API.

## Features

- **Real-time Weather Data**: Get current weather conditions for any city
- **5-Day Forecast**: Extended weather predictions with daily highs and lows
- **Current Location**: Use geolocation to get weather for your current location
- **Detailed Weather Information**: Includes temperature, humidity, wind speed, pressure, visibility, and more
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, beautiful interface with smooth animations
- **API Key Management**: Secure storage of API keys in local storage

## How to Use

### 1. Get an API Key
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. The free tier allows 1,000 calls per day

### 2. Setup
1. Open `weather-app.html` in your web browser
2. Enter your OpenWeatherMap API key in the input field at the top
3. Click "Save" to store the key (it will be saved locally in your browser)

### 3. Get Weather Information
- **Search by City**: Enter a city name in the search box and click search
- **Current Location**: Click "Current Location" to use your device's GPS
- **View Details**: See current weather, 5-day forecast, and detailed meteorological data

## Files Structure

```
weather-app/
├── weather-app.html      # Main HTML file
├── weather-styles.css    # CSS styling and responsive design
├── weather-app.js        # JavaScript functionality and API integration
└── README.md            # This documentation file
```

## Technical Details

### API Integration
- Uses OpenWeatherMap's Current Weather API and 5-Day Forecast API
- Supports both city name search and geographic coordinates
- Handles API errors gracefully with user-friendly messages

### Browser Compatibility
- Modern browsers with ES6+ support
- Geolocation API support required for current location feature
- Local Storage for API key persistence

### Responsive Design
- Mobile-first approach
- Flexible grid layouts using CSS Grid
- Touch-friendly interface elements
- Optimized for various screen sizes

## Weather Data Displayed

### Current Weather
- Temperature (°C)
- Weather description
- Weather icon
- Location with coordinates

### 5-Day Forecast
- Daily high/low temperatures
- Weather conditions
- Weather icons
- Day of the week

### Detailed Information
- "Feels like" temperature
- Humidity percentage
- Wind speed (km/h)
- Atmospheric pressure (hPa)
- Visibility (km)
- Sunrise and sunset times
- UV Index (N/A - requires additional API)

## Error Handling

The application includes comprehensive error handling for:
- Invalid city names
- Network connectivity issues
- Geolocation permission denial
- Invalid or missing API keys
- API rate limiting

## Privacy & Security

- API keys are stored locally in your browser's local storage
- No weather data is stored or transmitted to external servers (except OpenWeatherMap)
- Location data is only used temporarily for weather queries

## Browser Requirements

- JavaScript enabled
- Local Storage support
- Modern CSS support (Grid, Flexbox)
- Fetch API support
- Geolocation API (optional, for current location feature)

## Troubleshooting

### Common Issues

1. **"Please enter your OpenWeatherMap API key first"**
   - Make sure you've entered and saved your API key
   - Verify the API key is valid and active

2. **"City not found"**
   - Check spelling of city name
   - Try adding country code (e.g., "London, UK")
   - Use more specific location names

3. **"Location access denied"**
   - Allow location access when prompted
   - Check browser permissions for location access

4. **Weather data not loading**
   - Check internet connection
   - Verify API key is valid and hasn't exceeded rate limits
   - Try refreshing the page

### Rate Limiting
- Free OpenWeatherMap accounts are limited to 1,000 calls per day
- If you hit the limit, wait 24 hours or upgrade your API plan
- The app displays appropriate error messages for rate limiting

## Customization

### Adding Temperature Units
The code includes utility functions to convert between Celsius and Fahrenheit. You can modify the `weather-app.js` file to:
- Change default units from Celsius to Fahrenheit
- Add a temperature unit toggle button
- Modify the display format

### Styling
Modify `weather-styles.css` to:
- Change color schemes
- Adjust responsive breakpoints
- Customize animations and transitions
- Add new weather condition themes

### Additional Features
Potential enhancements:
- Weather maps integration
- Hourly forecasts
- Weather alerts and warnings
- Historical weather data
- Multiple location favorites
- Weather widgets for other websites

## License

This weather application is provided as-is for educational and personal use. Please respect OpenWeatherMap's terms of service and API usage policies.

## Support

For technical issues:
1. Check the browser console for error messages
2. Verify your API key is valid
3. Ensure you have a stable internet connection
4. Try the application with a different browser

For OpenWeatherMap API issues, visit their [documentation](https://openweathermap.org/faq) or [support center](https://openweathermap.org/support).
