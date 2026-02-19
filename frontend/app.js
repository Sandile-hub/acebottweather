const API_URL = 'http://192.168.43.199:3000/weather/latest';
const statusEl = document.getElementById('status');


async function loadWeather() {
try {
const res = await fetch(API_URL);
const data = await res.json();


temp.textContent = data.temperature;
humidity.textContent = data.humidity;
pressure.textContent = data.pressure;
wind.textContent = data.wind;
rain.textContent = data.rain;
light.textContent = data.light;


statusEl.textContent = 'Live • ' + new Date().toLocaleTimeString();
} catch (e) {
statusEl.textContent = 'Disconnected';
}
}


loadWeather();
setInterval(loadWeather, 5000);

