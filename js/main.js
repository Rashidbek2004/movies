const img1 = document.querySelector(".img1");
const modal = document.querySelector(".modal");
const exit = document.querySelector(".exit");
const cards = document.querySelector(".cards");

const api =
  "https://api.themoviedb.org/3/movie/popular?api_key=e3eba846fb6af8da7df4730f6734f0f7&language=en-US&page=1";

img1.addEventListener("click", () => {
  modal.classList.add("active");
});

let data1 = [];

const getData = async (link) => {
  const req = await fetch(link);
  const data = await req.json();
  writeData(data?.results);
  data1 = data;
};
getData(api);

const writeData = (info) => {
  cards.innerHTML = "";
  info.forEach((item) => {
    cards.innerHTML += ` <div class="card" onclick="imgBtn()">
              <h1>${item?.original_title}</h1>
              <div class="image">
                <img
                  class="img1 "
                  src="https://image.tmdb.org/t/p/w500/${item?.backdrop_path}"
                  alt=""
                />
              </div>
            </div>`;
  });
};
const imgBtn = (info) => {
  modal.classList.add("active");
  modal.innerHTML = `<h2 class="exit" onclick="exitModal()">exit</h2>
          <div class="image">
            <img src="./imgs/photo_2025-10-24_15-39-53.jpg" alt="" />
          </div>
          <div class="info">
            <div class="card">
              <div class="write">
                <h1>war of the worlds</h1>
              </div>
              <div class="rows">
                <div class="row">
                  <h3>Release-date:</h3>
                </div>
                <div class="row">
                  <span>2025-07-29</span>
                </div>
              </div>
              <div class="rows">
                <div class="row">
                  <h3>Popularity:</h3>
                </div>
                <div class="row">
                  <span>2025-07-29</span>
                </div>
              </div>
              <div class="rows">
                <div class="row">
                  <h3>original language</h3>
                </div>
                <div class="row">
                  <span>2025-07-29</span>
                </div>
              </div>
            </div>
          </div>`;
};

const exitModal = () => {
  modal.classList.remove("active");
};
