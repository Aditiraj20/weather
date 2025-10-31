const apiKey = "2cce6feb9cbf48adae1163111253010";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const weatherResult = document.getElementById("weatherResult");
const loadingOverlay = document.getElementById("loadingOverlay");
const quickCityBtns = document.querySelectorAll('.quick-city');

// Event listeners
searchBtn.addEventListener("click", handleSearch);
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
});

// Quick city buttons
quickCityBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const city = btn.dataset.city;
    cityInput.value = city;
    getWeather(city);
  });
});

// Handle search
function handleSearch() {
  const city = cityInput.value.trim();
  if (!city) {
    showError("Please enter a city name.");
    return;
  }
  getWeather(city);
}

// Show loading state
function showLoading() {
  loadingOverlay.style.display = "flex";
}

// Hide loading state
function hideLoading() {
  loadingOverlay.style.display = "none";
}

// Show error message
function showError(message) {
  weatherResult.innerHTML = `
    <div class="error-message">
      <p>${message}</p>
    </div>
  `;
}

// Get weather data
async function getWeather(city) {
  showLoading();
  
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=yes`;

  try {
    const response = await fetch(url, { cache: "no-store" });
    const data = await response.json();

    if (data.error) {
      hideLoading();
      showError(data.error.message);
      return;
    }

    hideLoading();
    displayWeather(data);
  } catch (error) {
    hideLoading();
    showError("Unable to fetch weather data. Please check your connection and try again.");
  }
}

// Display weather data
function displayWeather(data) {
  const { location, current } = data;
  const { name, country, localtime } = location;
  const { temp_c, condition, humidity, wind_kph, pressure_mb, feelslike_c, uv, vis_km } = current;
  
  // Format local time
  const localTime = new Date(localtime).toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  weatherResult.innerHTML = `
    <div class="weather-info">
      <div class="weather-main">
        <img src="https:${condition.icon}" alt="${condition.text}" class="weather-icon">
        <div>
          <div class="temperature">${temp_c}°C</div>
          <div class="weather-condition">${condition.text}</div>
        </div>
      </div>
      
      <h2 style="margin-bottom: 10px; color: #2c3e50;">${name}, ${country}</h2>
      <p style="margin-bottom: 20px; color: #7f8c8d; font-size: 0.9rem;">${localTime}</p>
      
      <div class="weather-details">
        <div class="detail-item">
          <span class="detail-icon">💧</span>
          <div class="detail-text">
            <div class="detail-label">Humidity</div>
            <div>${humidity}%</div>
          </div>
        </div>
        
        <div class="detail-item">
          <span class="detail-icon">💨</span>
          <div class="detail-text">
            <div class="detail-label">Wind Speed</div>
            <div>${wind_kph} km/h</div>
          </div>
        </div>
        
        <div class="detail-item">
          <span class="detail-icon">🌡️</span>
          <div class="detail-text">
            <div class="detail-label">Feels Like</div>
            <div>${feelslike_c}°C</div>
          </div>
        </div>
        
        <div class="detail-item">
          <span class="detail-icon">👁️</span>
          <div class="detail-text">
            <div class="detail-label">Visibility</div>
            <div>${vis_km} km</div>
          </div>
        </div>
        
        <div class="detail-item">
          <span class="detail-icon">🌞</span>
          <div class="detail-text">
            <div class="detail-label">UV Index</div>
            <div>${uv}</div>
          </div>
        </div>
        
        <div class="detail-item">
          <span class="detail-icon">📊</span>
          <div class="detail-text">
            <div class="detail-label">Pressure</div>
            <div>${pressure_mb} mb</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Add some animation effects
document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.container');
  container.style.opacity = '0';
  container.style.transform = 'translateY(20px)';
  
  setTimeout(() => {
    container.style.transition = 'all 0.6s ease';
    container.style.opacity = '1';
    container.style.transform = 'translateY(0)';
  }, 100);
});