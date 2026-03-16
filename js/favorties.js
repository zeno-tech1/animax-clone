const favoriteContainer = document.getElementById("favoriteContainer");

const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

favorites.forEach(function(title){
  const card = document.createElement("div");
  card.classList.add("anime-card");

  card.innerHTML = `
    <p>${title}</p>
    <button class="fav-btn active">❤</button>
  `;

  favoriteContainer.appendChild(card);
});