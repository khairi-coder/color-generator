const card1 = document.querySelector("#card1");
const card2 = document.querySelector("#card2");

const button = document.querySelector("#change-btn");
const button2 = document.querySelector("#change-btn2");

const rgbText = document.querySelector("#rgb-text");
const rgbText2 = document.querySelector("#rgb-text2");

button.addEventListener("click", function () {
  const color = {
    red: Math.floor(Math.random() * 256),
    green: Math.floor(Math.random() * 256),
    blue: Math.floor(Math.random() * 256),
  };

  const rgb = `rgb(${color.red}, ${color.green}, ${color.blue})`;
  card1.style.backgroundColor = rgb;

  rgbText.textContent = rgb;
  addToHistory(rgb);
});

button2.addEventListener("click", function () {
  const color2 = {
    red: Math.floor(Math.random() * 256),
    green: Math.floor(Math.random() * 256),
    blue: Math.floor(Math.random() * 256),
  };

  const rgb = `rgb(${color2.red}, ${color2.green}, ${color2.blue})`;
  card2.style.backgroundColor = rgb;

  rgbText2.textContent = rgb;
  addToHistory2(rgb);
});

const historyList = [];

function addToHistory(rgb) {
  historyList.push(rgb);
  const circle = document.createElement("div");
  circle.style.width = "40px";
  circle.style.height = "40px";
  circle.style.backgroundColor = rgb;

  document.querySelector("#history").appendChild(circle);
}

const historyList2 = [];

function addToHistory2(rgb) {
  historyList2.push(rgb);

  const circle = document.createElement("div");
  circle.style.width = "40px";
  circle.style.height = "40px";
  circle.style.backgroundColor = rgb;

  document.querySelector("#history2").appendChild(circle);
}

const refreshBtn = document.querySelector("#refresh-btn");

refreshBtn.addEventListener("click", function () {
  location.reload();
});
