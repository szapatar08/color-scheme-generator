const $ = (s) => document.querySelector(s);
const url = (mode, hex) =>
  `https://www.thecolorapi.com/scheme?hex=${hex}&format=json&mode=${mode}&count=5`;

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const mainColor = $("#color").value.substring(1);
  const type = $("#type").value;
  const colorsArray = await colors(type, mainColor);
  colorsArray.forEach((color, i) => {
    $(`#color-${i}`).style.backgroundColor = color.hex.value;
    $(`#color-${i}`).dataset.color = color.hex.value;
    $(`#text-${i}`).textContent = color.hex.value;
  });
});

$("main").addEventListener("click", (e) => {
  if (e.target.dataset.color) {
    navigator.clipboard.writeText(e.target.dataset.color);
    $("#copy-modal").classList.remove("hidden");
    setTimeout(() => $("#copy-modal").classList.add("hidden"), 1000);
  }
});

async function colors(mode, hex) {
  const res = await fetch(url(mode, hex));
  const data = await res.json();

  return data.colors;
}
