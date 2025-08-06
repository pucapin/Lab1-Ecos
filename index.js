const userArea = document.querySelector(".user-area");
const container = document.getElementById("container");
const results = document.getElementById("results");
const boredBtn = document.getElementById("im-bored");
const animeBtn = document.getElementById("get-anime");
const catBtn = document.getElementById("get-cat");

const fetchRandomUser = async () => {
  userArea.innerHTML = `<div class="spinner"></div>`;
  let data = await fetch("https://randomuser.me/api");
  data = await data.json();
  return data;
};

fetchRandomUser().then((data) => {
  const renderUser = data.results.map((user) => {
    return `
         <div class="user-profile">
            <p class="username">${user.name.first} ${user.name.last}</p>
            <img src=${user.picture.thumbnail} class="pfp"></img>
         </div>
         `;
  });
  userArea.innerHTML = renderUser;
}).catch(() => {
  userArea.innerHTML = `<p class="username">User info missing...</p>`;

})

// función para fetch bored api al usar el botón "im bored"

const fetchBored = async () => {
  let data = await fetch("https://bored.api.lewagon.com/api/activity/");
  data = await data.json();
  return data;
};

async function fetchAnime(url) {
  let data = await fetch(url);
  data = await data.json();
  return data.data;
}

boredBtn.addEventListener("click", () => {
  results.innerHTML = `<div class="spinner"></div>`;

  fetchBored()
    .then((data) => {
      container.innerHTML = "";
      results.innerHTML = `
        <h1 class="title">${data.activity}</h1>
        <p class="type">${data.type}</p>
        <p class="people">People needed: ${data.participants}</p>
  `;
    })
    .catch((error) => {
      console.error(error)
      results.innerHTML = `
    <h2 class="oops">Oops! Content not found</h2>
    `;
    });
});

animeBtn.addEventListener("click", () => {
  results.innerHTML = "";
  container.innerHTML = `
  <form id="searchForm">
  <input type="text" id="searchQuery" placeholder="Search Anime"/>
    <select id="animeType">
    <option value="">All Types</option>
    <option value="tv">TV</option>
    <option value="movie">Movie</option>
    <option value="ova">OVA</option>
    <option value="special">Special</option>
  </select>
    <button type="submit">Search</button>
  </form>
`;
  document
    .getElementById("searchForm")
    .addEventListener("submit", handleSearch);
});

async function handleSearch(e) {
  e.preventDefault(); // no se recarga la pag}

  results.innerHTML = `<div class="spinner"></div>`;

  const query = document.getElementById("searchQuery").value;
  const type = document.getElementById("animeType").value;

  let url = `https://api.jikan.moe/v4/anime?q=${query}&limit=${5}`;
  if (type) {
    url += `&type=${type}`;
  }

  fetchAnime(url)
    .then((data) => {
      if (!data || data.length === 0) {
        results.innerHTML = "<p>No results found.</p>";
        return;
      }
      results.innerHTML = "";

      data.forEach((element) => {
        const animeElement = document.createElement("div");
        animeElement.innerHTML = `
        <h3>${element.title}</h3>
        <img src="${element.images.jpg.image_url}" width="100" />
        <p>Type: ${element.type}</p>
        <p>Episodes: ${element.episodes}</p>
      `;
        results.appendChild(animeElement);
      });
    })
    .catch(() => {
      results.innerHTML = `
    <h2 class="oops">Oops! Content not found</h2>
    `;
    });
}

// Cat function - button /////////////////

async function fetchCat() {
  let data = await fetch("https://catfact.ninja/fact");
  data = await data.json();
  return data;
}

catBtn.addEventListener("click", () => {
  container.innerHTML = ``;
  results.innerHTML = `<div class="spinner"></div>`;

  fetchCat()
    .then((data) => {
      results.innerHTML = `
  <h2 id="cat-fact">${data.fact}</h2>
  <img src="cat.jpg" alt="" id="cat-img">

  `;
    })
    .catch(() => {
      results.innerHTML = `
    <h2 class="oops">Oops! Content not found</h2>
    `;
    });
});
