
const apiKey = "b2ccbeab462a79cd795e419cc8478572";
const searchForm = document.querySelector("#search-form");
const cityInput = document.querySelector("#city-input");
const searchButton = document.querySelector("#search-button");
const statusMessage = document.querySelector("#status-message");
const weatherCard = document.querySelector("#weather-card");
const emptyState = document.querySelector("#empty-state");

function showMessage(message) {
	statusMessage.textContent = message;
	statusMessage.hidden = false;
}

function showWeather(weather) {
	document.querySelector("#city-name").textContent = `${weather.name}, ${weather.sys.country}`;
	document.querySelector("#weather-date").textContent = new Date().toLocaleDateString(undefined, {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric"
	});
	document.querySelector("#temperature").textContent = Math.round(weather.main.temp);
	document.querySelector("#weather-description").textContent = weather.weather[0].description;
	document.querySelector("#feels-like").textContent = Math.round(weather.main.feels_like);
	document.querySelector("#humidity").textContent = weather.main.humidity;
	document.querySelector("#wind-speed").textContent = weather.wind.speed;

	const iconCode = weather.weather[0].icon;
	const weatherIcon = document.querySelector("#weather-icon");
	weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
	weatherIcon.alt = weather.weather[0].description;

	const condition = weather.weather[0].main.toLowerCase();
	if (condition === "clear") {
		document.body.dataset.weather = "clear";
	} else if (condition === "rain" || condition === "drizzle" || condition === "thunderstorm") {
		document.body.dataset.weather = "rain";
	} else if (condition === "clouds") {
		document.body.dataset.weather = "clouds";
	} else {
		delete document.body.dataset.weather;
	}

	weatherCard.hidden = false;
	emptyState.hidden = true;
}

async function getWeather(city) {
	searchButton.disabled = true;
	searchButton.querySelector("span").textContent = "Loading...";
	statusMessage.hidden = false;
	statusMessage.textContent = `Getting weather for ${city}...`;

	try {
		const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
		const response = await fetch(url);

		if (!response.ok) {
			if (response.status === 404) {
				throw new Error("City not found. Check the spelling and try again.");
			}
			if (response.status === 401) {
				throw new Error("The API key is not valid yet. Check your key and try again.");
			}
			throw new Error("We couldn't get the weather. Please try again.");
		}

		const weather = await response.json();
		showWeather(weather);
		statusMessage.hidden = true;
	} catch (error) {
		showMessage(error.message || "Something went wrong. Check your connection and try again.");
	} finally {
		searchButton.disabled = false;
		searchButton.querySelector("span").textContent = "Search";
	}
}

searchForm.addEventListener("submit", (event) => {
	event.preventDefault();
	const city = cityInput.value.trim();

	if (city === "") {
		showMessage("Please enter a city name.");
		cityInput.focus();
		return;
	}

	getWeather(city);
});