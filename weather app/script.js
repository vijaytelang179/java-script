const weather = document.querySelector('.weather');
const cityElement = document.querySelector('.city');
const tempElement = document.querySelector('.temp');
const descriptionElement = document.querySelector('.description');
const humidityElement = document.querySelector('.humidity');
const windElement = document.querySelector('.wind');
const iconElement = document.querySelector('.icon');
const searchInput = document.querySelector('.search-bar');
const searchButton = document.querySelector('.search button');

const weatherCodeMap = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Rime fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  56: 'Freezing drizzle',
  57: 'Freezing drizzle',
  61: 'Light rain',
  63: 'Rain',
  65: 'Heavy rain',
  66: 'Freezing rain',
  67: 'Freezing rain',
  71: 'Light snow',
  73: 'Snow',
  75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Rain showers',
  81: 'Rain showers',
  82: 'Violent rain showers',
  85: 'Snow showers',
  86: 'Heavy snow showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with hail',
  99: 'Thunderstorm with hail'
};

function getWeatherEmoji(code) {
  if (code >= 95) return '⛈️';
  if (code >= 80) return '🌧️';
  if (code >= 71) return '❄️';
  if (code >= 61) return '🌦️';
  if (code >= 45) return '🌫️';
  if (code === 3) return '☁️';
  if (code >= 1) return '⛅';
  return '☀️';
}

function displayWeather(data) {
  const cityName = data.city;
  const weatherCode = data.current.weather_code;
  const temp = data.current.temperature_2m;
  const humidity = data.current.relative_humidity_2m;
  const wind = data.current.wind_speed_10m;
  const description = weatherCodeMap[weatherCode] || 'Unknown weather';

  cityElement.textContent = `Weather in ${cityName}`;
  iconElement.src = '';
  iconElement.alt = description;
  iconElement.textContent = getWeatherEmoji(weatherCode);
  descriptionElement.textContent = description;
  tempElement.textContent = `${Math.round(temp)}°C`;
  humidityElement.textContent = `Humidity: ${humidity}%`;
  windElement.textContent = `Wind speed: ${wind.toFixed(1)} km/hr`;
  weather.classList.remove('loading');
}

function fetchWeather(city) {
  if (!city) {
    cityElement.textContent = 'Please enter a city name';
    weather.classList.remove('loading');
    return;
  }

  weather.classList.add('loading');
  cityElement.textContent = 'Loading...';
  tempElement.textContent = '';
  descriptionElement.textContent = '';
  humidityElement.textContent = '';
  windElement.textContent = '';
  iconElement.textContent = '';

  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
    .then((response) => response.json())
    .then((geoData) => {
      const result = geoData.results?.[0];

      if (!result) {
        throw new Error('City not found');
      }

      return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${result.latitude}&longitude=${result.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`)
        .then((response) => response.json())
        .then((currentWeather) => ({
          city: result.name,
          current: currentWeather.current
        }));
    })
    .then(displayWeather)
    .catch(() => {
      cityElement.textContent = 'City not found';
      tempElement.textContent = '';
      descriptionElement.textContent = '';
      humidityElement.textContent = '';
      windElement.textContent = '';
      iconElement.textContent = '';
      weather.classList.remove('loading');
    });
}

searchButton.addEventListener('click', () => {
  fetchWeather(searchInput.value.trim());
});

searchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    fetchWeather(searchInput.value.trim());
  }
});

fetchWeather('Denver');
