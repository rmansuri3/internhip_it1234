const userGrid = document.querySelector("#user-grid");
const refreshButton = document.querySelector("#refresh-button");
const statusMessage = document.querySelector("#status-message");
const userCount = document.querySelector("#user-count");

function createUserCard(user, index) {
	const card = document.createElement("article");
	card.className = "user-card";
	card.style.setProperty("--card-index", index);

	const portrait = document.createElement("div");
	portrait.className = "portrait-wrap";
	const image = document.createElement("img");
	image.className = "user-photo";
	image.src = user.picture.large;
	image.alt = `Portrait of ${user.name.first} ${user.name.last}`;
	image.loading = "lazy";
	portrait.append(image);

	const details = document.createElement("div");
	details.className = "user-details";
	const name = document.createElement("h3");
	name.className = "user-name";
	name.textContent = `${user.name.first} ${user.name.last}`;
	const location = document.createElement("p");
	location.className = "user-location";
	location.textContent = `${user.location.city}, ${user.location.country}`;
	const email = document.createElement("a");
	email.className = "user-email";
	email.href = `mailto:${user.email}`;
	email.textContent = user.email;

	details.append(name, location, email);
	card.append(portrait, details);
	return card;
}

async function loadUsers() {
	refreshButton.disabled = true;
	refreshButton.classList.add("is-loading");
	statusMessage.textContent = "Finding people...";
	statusMessage.hidden = false;
	userGrid.setAttribute("aria-busy", "true");

	try {
		const response = await fetch("https://randomuser.me/api/?results=5");
		if (!response.ok) {
			throw new Error(`Request failed with status ${response.status}`);
		}

		const data = await response.json();
		if (!Array.isArray(data.results) || data.results.length === 0) {
			throw new Error("No users were returned");
		}

		const cards = data.results.map(createUserCard);
		userGrid.replaceChildren(...cards);
		userCount.textContent = String(data.results.length).padStart(2, "0");
		statusMessage.hidden = true;
	} catch (error) {
		statusMessage.textContent = "We couldn't load the directory. Check your connection and try again.";
		userGrid.replaceChildren();
		userCount.textContent = "";
		console.error("Error loading users:", error);
	} finally {
		refreshButton.disabled = false;
		refreshButton.classList.remove("is-loading");
		userGrid.setAttribute("aria-busy", "false");
	}
}

refreshButton.addEventListener("click", loadUsers);
loadUsers();