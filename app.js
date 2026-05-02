// Cache DOM elements for user input, actions, and UI updates
const inptEl = document.querySelector("#search-val");
const searchBtn = document.querySelector("#searchBtn");
const resultContainer = document.querySelector(".result-container");
const msg = document.querySelector(".message-container");

// Base API endpoint for GitHub user data
const API_URL = "https://api.github.com/users/";

// Trigger data fetch on button click
searchBtn.addEventListener("click", getData);
inptEl.addEventListener("keydown", (evt) => {
  if (event.key === "Enter") getData();
});

let user;

// Fetch user data from API and manage UI states
async function getData() {
  const username = inptEl.value.trim();

  // Validate input before making API call
  if (!username) {
    showMessage("Please enter a username", "error");
    return;
  }

  // Show loading state and clear previous results
  showMessage("Loading...", "loading");
  resultContainer.innerHTML = "";

  try {
    // Fetch user data from GitHub API
    const apiData = await fetch(`${API_URL}${username}`);
    user = await apiData.json();

    // Handle case when user is not found
    if (user.message === "Not Found") {
      showMessage("User not found!", "error");
      return;
    }

    // Hide message and render user profile
    hideMessage();
    render();
  } catch (error) {
    showMessage("Something went wrong!", "error");
  }
}

// Render user profile card dynamically
function render() {
  resultContainer.innerHTML = `
    <div class="card">
      <img src="${user.avatar_url}" />
      <h2>${user.name || user.login}</h2>
      <p>${user.bio || "No bio available"}</p>

  </div>
 <div class="stats">
  <div>
    <span class="stat-number">${user.followers}</span>
    <span class="stat-label">👥 Followers</span>
  </div>
  <div>
    <span class="stat-number">${user.public_repos}</span>
    <span class="stat-label">📦 Repositories</span>
  </div>
  <div>
    <span class="stat-number">${user.following}</span>
    <span class="stat-label">⭐ Following</span>
  </div>
</div>
  `;
}

// Display message (loading / error / success) with dynamic styling
function showMessage(text, type) {
  msg.style.display = "block";
  msg.className = `message-container ${type}`;
  msg.textContent = text;
}

// Hide message container when not needed
function hideMessage() {
  msg.style.display = "none";
}
