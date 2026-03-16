const params = new URLSearchParams(window.location.search);
const animeId = params.get("id");

const anime = animeList.find(function(item){
  return item.id == animeId;
});

const animeDetail = document.getElementById("animeDetail");

if(anime){
  let episodeHtml = "";

  anime.episodes.forEach(function(ep){
    episodeHtml += `<li>${ep}</li>`;
  });

  animeDetail.innerHTML = `
    <h2>${anime.title}</h2>
    <img src="${anime.image}" alt="${anime.title}" style="width:100%; border-radius:10px;">
    <p>${anime.description}</p>
    <h3>Episodes</h3>
    <ul>${episodeHtml}</ul>
  `;
}