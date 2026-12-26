const catApi = `https://api.thecatapi.com/v1/images/search?limit=10`;
const dogApi = `https://dog.ceo/api/breeds/image/random/10`;
const catsWrapper = document.getElementById("catsWrapper");
const dogsWrapper = document.getElementById("dogsWrapper");
const loadingBtns = document.querySelectorAll(".loadingBtns");

function setPet() {
  loadingBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pet = btn.dataset.tag;
      if (pet === "cat") {
        fetchData(catApi, pet);
      } else {
        fetchData(dogApi, pet);
      }
        
    });
  });
}
setPet();

async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    return `Invalid response: ${response.status}`;
  }
  const result = await response.json();
  console.log(result);
  if (pet === "cat") {
    renderCats(result);
  } else {
    renderDogs(result);
  }
}
function renderCats(data) {
  data.forEach((cat) => {
    const catCard = document.createElement("div");
    catCard.classList.add("petCard");
    catCard.innerHTML = `
        <img src="${cat.url}" alt="">
    `;
    catsWrapper.appendChild(catCard);
  });
}
function renderDogs(data) {
  const dogsData = data.message;
  dogsData.forEach((dog) => {
    const dogCard = document.createElement("div");
    dogCard.classList.add("petCard");
    const image = document.createElement("img");
    image.src = dog;
    const cardOverlay = document.createElement("div");
    cardOverlay.classList.add("cardOverlay");
    cardOverlay.innerHTML = `
        <i class="fa-regular fa-heart"></i> 
   `;
    dogCard.append(image, cardOverlay);
    dogsWrapper.appendChild(dogCard);
  });
}

//<i class="fa-solid fa-cat"></i>
// <i class="fa-solid fa-dog"></i>
//<i class="fa-regular fa-paw"></i>
//<i class="fa-thin fa-paw"></i>
//<i class="fa-solid fa-paw"></i>
