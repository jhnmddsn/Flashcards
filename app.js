let index = 0;
const front = document.getElementById("front");
const back = document.getElementById("back");

function showCard() {
  front.textContent = cards[index].front;
  back.textContent = cards[index].back;
  back.classList.add("hidden");
}

document.getElementById("card").onclick = () => {
  back.classList.toggle("hidden");
};

let startX = 0;

document.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", e => {
  let diff = e.changedTouches[0].clientX - startX;
  if (diff < -50) index = (index + 1) % cards.length;
  if (diff > 50) index = (index - 1 + cards.length) % cards.length;
  showCard();
});

showCard();