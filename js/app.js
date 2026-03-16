const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".anime-card");

searchInput.addEventListener("input", function () {

  const searchText = searchInput.value.toLowerCase();

  cards.forEach(function(card){

    const title = card.querySelector("p").textContent.toLowerCase();

    if(title.includes(searchText)){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  });

});

const favButtons = document.querySelectorAll(".fav-btn");

favButtons.forEach(function(button){

  button.addEventListener("click", function(){

    const card = button.closest(".anime-card");
    const title = card.querySelector("p").textContent;

    console.log(title);

    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.includes(title)){
      favorites = favorites.filter(function(item){
        return item !== title;
      });
    } else {
      favorites.push(title);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));

    button.classList.toggle("active");

  });

});

const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

favButtons.forEach(function(button){
  const card = button.closest(".anime-card");
  const title = card.querySelector("p").textContent;

  if(savedFavorites.includes(title)){
    button.classList.add("active");
  }
});
