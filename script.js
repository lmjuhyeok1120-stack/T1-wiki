let playerImages = [
  "media/Zeus.jpg",
  "media/ Oner.jpg",
  "media/Faker.jpg",
  "media/Paze.jpg",
  "media/Keria.jpg",
];

let playerInfo = [
  "탑 (Top) - Zeus (최우제) -잠시 군대 다녀온 T1의 탑 라이너",
  "정글 (Jungle) - Oner (문현준)-캐니언과 양대산맥인선수",
  "미드 (Mid) - Faker (이상혁) - T1의 심장이자 살아있는 전설",
  "바텀 (ADC) - Paze (김수환)-앞으로가 기대되는 선수",
  "서포터 (Support) - Keria 이변이 없는 역최괴(류민석)",
];

function drawImage() {
  let sel = document.getElementById("playerSelect");
  let img = document.getElementById("playerImage");
  let desc = document.getElementById("playerDesc");

  let index = sel.selectedIndex;
  img.src = playerImages[index];
  desc.innerHTML = playerInfo[index];
}

function nextPlayer() {
  let sel = document.getElementById("playerSelect");
  let nextIndex = sel.selectedIndex + 1;

  if (nextIndex >= playerImages.length) {
    nextIndex = 0;
  }

  sel.selectedIndex = nextIndex;
  drawImage();
}

function changeTextStyle() {
  let p = document.getElementById("intro-text");
  p.style.color = "#1109f6";
  p.style.fontSize = "22px";
  p.style.border = "2px solid #E2012D";
  p.style.padding = "10px";
}

function resetTextStyle() {
  let p = document.getElementById("intro-text");
  p.style.color = "#ffffff";
  p.style.fontSize = "16px";
  p.style.border = "none";
  p.style.padding = "0px";
}
