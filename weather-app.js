// Weather App JavaScript
class WeatherApp {
    constructor() {
        this.apiKey = '';
        this.baseUrl = 'https://api.openweathermap.org/data/2.5';
        this.geoUrl = 'https://api.openweathermap.org/geo/1.0';

        this.initializeElements();
        this.loadApiKey();
        this.bindEvents();
    }

    initializeElements() {
        // Search elements
        this.cityInput = document.getElementById('cityInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.currentLocationBtn = document.getElementById('currentLocationBtn');

        // API key elements
        this.apiKeyInput = document.getElementById('apiKeyInput');
        this.saveApiKeyBtn = document.getElementById('saveApiKey');

        // Display elements
        this.loading = document.getElementById('loading');
        this.errorMessage = document.getElementById('errorMessage');
        this.errorText = document.getElementById('errorText');
        this.weatherDisplay = document.getElementById('weatherDisplay');
        this.currentWeather = document.getElementById('currentWeather');
        this.forecastSection = document.getElementById('forecastSection');
        this.weatherDetails = document.getElementById('weatherDetails');
    }

    loadApiKey() {
        this.apiKey = localStorage.getItem('weatherApiKey') || '';
        if (this.apiKey) {
            this.apiKeyInput.value = this.apiKey;
        }
    }

    saveApiKey() {
        this.apiKey = this.apiKeyInput.value.trim();
        if (this.apiKey) {
            localStorage.setItem('weatherApiKey', this.apiKey);
            this.showError('API key saved successfully!', false);
        } else {
            this.showError('Please enter a valid API key');
        }
    }

    bindEvents() {
        this.searchBtn.addEventListener('click', () => this.searchWeather());
        this.cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchWeather();
        });
        this.currentLocationBtn.addEventListener('click', () => this.getCurrentLocation());
        this.saveApiKeyBtn.addEventListener('click', () => this.saveApiKey());

        // Auto-save API key when user types and leaves the field
        this.apiKeyInput.addEventListener('blur', () => this.saveApiKey());
    }

    async searchWeather() {
        const city = this.cityInput.value.trim();
        if (!city) {
            this.showError('Please enter a city name');
            return;
        }

        if (!this.apiKey) {
            this.showError('Please enter your OpenWeatherMap API key first');
            return;
        }

        this.showLoading(true);
        this.hideError();

        try {
            await this.getWeatherByCity(city);
        } catch (error) {
            this.showError('Failed to fetch weather data. Please check your internet connection and API key.');
            console.error('Weather search error:', error);
        } finally {
            this.showLoading(false);
        }
    }

    async getCurrentLocation() {
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by this browser');
            return;
        }

        this.showLoading(true);
        this.hideError();

        navigator.geolocation.getCurrentPosition(
            async(position) => {
                const { latitude, longitude } = position.coords;
                try {
                    await this.getWeatherByCoords(latitude, longitude);
                } catch (error) {
                    this.showError('Failed to fetch weather data for your location');
                    console.error('Geolocation weather error:', error);
                } finally {
                    this.showLoading(false);
                }
            },
            (error) => {
                this.showLoading(false);
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        this.showError('Location access denied by user');
                        break;
                    case error.POSITION_UNAVAILABLE:
                        this.showError('Location information unavailable');
                        break;
                    case error.TIMEOUT:
                        this.showError('Location request timed out');
                        break;
                    default:
                        this.showError('An unknown error occurred while getting location');
                        break;
                }
            }
        );
    }

    async getWeatherByCity(city) {
        const response = await fetch(
            `${this.geoUrl}/direct?q=${encodeURIComponent(city)}&limit=1&appid=${this.apiKey}`
        );

        if (!response.ok) {
            throw new Error(`Geocoding API error: ${response.status}`);
        }

        const data = await response.json();

        if (!data || data.length === 0) {
            throw new Error(`City "${city}" not found`);
        }

        const { lat, lon } = data[0];
        await this.getWeatherByCoords(lat, lon, data[0].name);
    }

    async getWeatherByCoords(lat, lon, cityName = '') {
        const weatherResponse = await fetch(
            `${this.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
        );

        const forecastResponse = await fetch(
            `${this.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric`
        );

        if (!weatherResponse.ok) {
            throw new Error(`Weather API error: ${weatherResponse.status}`);
        }

        if (!forecastResponse.ok) {
            throw new Error(`Forecast API error: ${forecastResponse.status}`);
        }

        const weatherData = await weatherResponse.json();
        const forecastData = await forecastResponse.json();

        this.displayWeather(weatherData, forecastData, cityName);
    }

    displayWeather(weatherData, forecastData, cityName = '') {
        const city = cityName || weatherData.name;
        const country = weatherData.sys.country;

        // Display current weather
        this.currentWeather.innerHTML = `
            <div class="weather-icon">
                <i class="${this.getWeatherIcon(weatherData.weather[0].main)}"></i>
            </div>
            <h2>${city}, ${country}</h2>
            <div class="temperature">${Math.round(weatherData.main.temp)}°C</div>
            <div class="description">${weatherData.weather[0].description}</div>
            <div class="location">
                <i class="fas fa-map-marker-alt"></i>
                Lat: ${weatherData.coord.lat.toFixed(2)}, Lon: ${weatherData.coord.lon.toFixed(2)}
            </div>
        `;

        // Display 5-day forecast
        this.displayForecast(forecastData);

        // Display weather details
        this.displayWeatherDetails(weatherData);

        // Show the weather display
        this.weatherDisplay.style.display = 'block';
        this.weatherDisplay.classList.add('fade-in');
    }

    displayForecast(forecastData) {
            const dailyForecasts = this.getDailyForecasts(forecastData.list);

            this.forecastSection.innerHTML = `
            <h3><i class="fas fa-calendar-week"></i> 5-Day Forecast</h3>
            <div class="forecast-container">
                ${dailyForecasts.map(day => `
                    <div class="forecast-item">
                        <div class="day">${this.formatDate(day.date)}</div>
                        <div class="weather-icon">
                            <i class="${this.getWeatherIcon(day.weather[0].main)}"></i>
                        </div>
                        <div class="temp">${Math.round(day.temp.max)}°/${Math.round(day.temp.min)}°</div>
                        <div class="description">${day.weather[0].description}</div>
                    </div>
                `).join('')}
            </div>
        `;
        
        this.forecastSection.classList.add('slide-up');
    }
    
    displayWeatherDetails(weatherData) {
        const details = [
            {
                icon: 'fas fa-thermometer-half',
                label: 'Feels Like',
                value: `${Math.round(weatherData.main.feels_like)}°C`
            },
            {
                icon: 'fas fa-tint',
                label: 'Humidity',
                value: `${weatherData.main.humidity}%`
            },
            {
                icon: 'fas fa-wind',
                label: 'Wind Speed',
                value: `${Math.round(weatherData.wind.speed * 3.6)} km/h`
            },
            {
                icon: 'fas fa-eye',
                label: 'Visibility',
                value: `${(weatherData.visibility / 1000).toFixed(1)} km`
            },
            {
                icon: 'fas fa-compress-arrows-alt',
                label: 'Pressure',
                value: `${weatherData.main.pressure} hPa`
            },
            {
                icon: 'fas fa-sun',
                label: 'UV Index',
                value: 'N/A' // UV index requires additional API call
            }
        ];
        
        // Add sunrise and sunset if available
        if (weatherData.sys.sunrise && weatherData.sys.sunset) {
            details.push(
                {
                    icon: 'fas fa-sunrise',
                    label: 'Sunrise',
                    value: new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                },
                {
                    icon: 'fas fa-sunset',
                    label: 'Sunset',
                    value: new Date(weatherData.sys.sunset * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
                }
            );
        }
        
        this.weatherDetails.innerHTML = `
            <h3><i class="fas fa-info-circle"></i> Weather Details</h3>
            <div class="details-grid">
                ${details.map(detail => `
                    <div class="detail-item">
                        <i class="${detail.icon}"></i>
                        <div class="label">${detail.label}</div>
                        <div class="value">${detail.value}</div>
                    </div>
                `).join('')}
            </div>
        `;
        
        this.weatherDetails.classList.add('slide-up');
    }
    
    getDailyForecasts(forecastList) {
        const dailyData = {};
        
        // Group forecasts by date
        forecastList.forEach(item => {
            const date = new Date(item.dt * 1000).toDateString();
            if (!dailyData[date]) {
                dailyData[date] = {
                    date: new Date(item.dt * 1000),
                    temp: { min: item.main.temp, max: item.main.temp },
                    weather: item.weather
                };
            } else {
                dailyData[date].temp.min = Math.min(dailyData[date].temp.min, item.main.temp);
                dailyData[date].temp.max = Math.max(dailyData[date].temp.max, item.main.temp);
            }
        });
        
        // Convert to array and sort by date, take next 5 days
        return Object.values(dailyData)
            .sort((a, b) => a.date - b.date)
            .slice(0, 5);
    }
    
    getWeatherIcon(weatherMain) {
        const iconMap = {
            'Clear': 'fas fa-sun',
            'Clouds': 'fas fa-cloud',
            'Rain': 'fas fa-cloud-rain',
            'Drizzle': 'fas fa-cloud-drizzle',
            'Thunderstorm': 'fas fa-bolt',
            'Snow': 'fas fa-snowflake',
            'Mist': 'fas fa-smog',
            'Fog': 'fas fa-smog',
            'Haze': 'fas fa-smog',
            'Dust': 'fas fa-wind',
            'Sand': 'fas fa-wind',
            'Ash': 'fas fa-wind',
            'Squall': 'fas fa-wind',
            'Tornado': 'fas fa-wind'
        };
        
        return iconMap[weatherMain] || 'fas fa-cloud';
    }
    
    formatDate(date) {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        if (date.toDateString() === today.toDateString()) {
            return 'Today';
        } else if (date.toDateString() === tomorrow.toDateString()) {
            return 'Tomorrow';
        } else {
            return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        }
    }
    
    showLoading(show) {
        this.loading.style.display = show ? 'block' : 'none';
        if (show) {
            this.weatherDisplay.style.display = 'none';
            this.hideError();
        }
    }
    
    showError(message, isError = true) {
        this.errorText.textContent = message;
        this.errorMessage.style.display = 'block';
        this.errorMessage.style.background = isError ? '#ffe6e6' : '#e6f7e6';
        this.errorMessage.style.borderColor = isError ? '#ff9999' : '#99cc99';
        this.errorMessage.style.color = isError ? '#cc0000' : '#006600';
        
        // Auto-hide success messages after 3 seconds
        if (!isError) {
            setTimeout(() => {
                this.hideError();
            }, 3000);
        }
    }
    
    hideError() {
        this.errorMessage.style.display = 'none';
    }
}

// Initialize the weather app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Add some utility functions for enhanced functionality
const WeatherUtils = {
    // Convert temperature between units
    celsiusToFahrenheit: (celsius) => (celsius * 9/5) + 32,
    fahrenheitToCelsius: (fahrenheit) => (fahrenheit - 32) * 5/9,
    
    // Get weather description in different languages
    getWeatherDescription: (weatherCode, language = 'en') => {
        const descriptions = {
            en: {
                clear: 'Clear sky',
                clouds: 'Cloudy',
                rain: 'Rain',
                drizzle: 'Drizzle',
                thunderstorm: 'Thunderstorm',
                snow: 'Snow',
                mist: 'Misty',
                fog: 'Foggy',
                haze: 'Hazy'
            }
        };
        
        return descriptions[language]?.[weatherCode] || weatherCode;
    },
    
    // Get weather theme colors
    getWeatherTheme: (weatherMain) => {
        const themes = {
            'Clear': { primary: '#FDB813', secondary: '#FF8C00' },
            'Clouds': { primary: '#636E72', secondary: '#2D3436' },
            'Rain': { primary: '#74B9FF', secondary: '#0984E3' },
            'Drizzle': { primary: '#74B9FF', secondary: '#81ECEC' },
            'Thunderstorm': { primary: '#A29BFE', secondary: '#6C5CE7' },
            'Snow': { primary: '#81ECEC', secondary: '#00B894' },
            'Mist': { primary: '#DDD6FE', secondary: '#A78BFA' },
            'Fog': { primary: '#DDD6FE', secondary: '#A78BFA' },
            'Haze': { primary: '#FDE68A', secondary: '#F59E0B' }
        };
        
        return themes[weatherMain] || themes['Clear'];
    }
};

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WeatherApp, WeatherUtils };
}