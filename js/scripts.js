const $ = (s) => document.querySelector(s);
const url = (mode, hex) =>
  `https://www.thecolorapi.com/scheme?hex=${hex}&format=json&mode=${mode}&count=5`;

$("form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const mainColor = $("#color").value.substring(1);
  const type = $("#type").value;
  const colorsArray = await colors(type, mainColor);
  $(`#color-0`).style.backgroundColor = colorsArray[0].hex.value;
  $(`#color-1`).style.backgroundColor = colorsArray[1].hex.value;
  $(`#color-2`).style.backgroundColor = colorsArray[2].hex.value;
  $(`#color-3`).style.backgroundColor = colorsArray[3].hex.value;
  $(`#color-4`).style.backgroundColor = colorsArray[4].hex.value;
});

async function colors(mode, hex) {
  const res = await fetch(url(mode, hex));
  const data = await res.json();

  return data.colors;
}
