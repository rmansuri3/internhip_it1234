
function fakeAPICall() {
	console.log("Fetching user details...");

	setTimeout(() => {
		console.log("User data received");

		setTimeout(() => {
			console.log("Processing Data...");
		}, 1000);
	}, 2000);
}

fakeAPICall();

// Task 2 – Promise example
const simulateFetch = new Promise((resolve, reject) => {
	const isOnline = true;

	setTimeout(() => {
		if (isOnline) {
			resolve("Data fetched successfully");
		} else {
			reject(new Error("Network error"));
		}
	}, 1500);
});

simulateFetch
	.then((message) => console.log(message))
	.catch((error) => console.error(error.message));

// Task 3 – Async/await with fetch
async function loadPosts() {
	try {
		const response = await fetch(
			"https://jsonplaceholder.typicode.com/posts?_limit=5"
		);

		if (!response.ok) {
			throw new Error(`Request failed with status ${response.status}`);
		}

		const posts = await response.json();
		console.log("Latest Posts:", posts);
	} catch (error) {
		console.error("Error loading posts:", error);
	}
}

loadPosts();

// Mini Challenge – Fetch and display the current weather in New Delhi
async function fetchWeather() {
	const url =
		"https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.23&current_weather=true";

	try {
		const response = await fetch(url);

		if (!response.ok) {
			throw new Error(`Request failed with status ${response.status}`);
		}

		const data = await response.json();
		const currentWeather = data.current_weather;

		if (!currentWeather) {
			throw new Error("Current weather data is unavailable");
		}

		console.log(`Temperature: ${currentWeather.temperature}°C`);
		console.log(`Wind speed: ${currentWeather.windspeed} km/h`);
	} catch (error) {
		console.error("Error fetching weather:", error.message);
	}
}

fetchWeather();
