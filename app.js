const inptEl = document.querySelector("#search-val");
const searchBtn = document.querySelector("#searchBtn");
const resultContainer = document.querySelector(".result-container");

const API_URL = "https://api.github.com/users/";

searchBtn.addEventListener("click", getData);

let user;
async function getData() {
  loading();
  resultContainer.innerHTML = "";
  const username = inptEl.value;

  if (!username) return;
  const ApiData = await fetch(`${API_URL}${username}`);
  user = await ApiData.json();

  if (user.message === "Not Found") {
    document.querySelector(".message-container").textContent =
      "User Not Found !";
    return;
  }
  reander();
}

function reander() {
  resultContainer.innerHTML = `
  <h2 class="user-name">${user.login}</h2>
        <div class="img-container">
          <img src="${user.avatar_url}" />
        </div>
        <p class="repo-count">${user.public_repos}</p>
  `;
}

function loading() {
  resultContainer.innerHTML = "Loading...";
}
