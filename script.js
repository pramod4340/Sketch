const container = document.querySelector(".container");
const colorInput = document.querySelector(".colorInput");
const changeColorInput = document.querySelector(".changeColorInput");
const boxSizeInput = document.querySelector(".boxSizeInput");
const resetSketch = document.querySelector(".resetSketch");
const reset = document.querySelector(".reset");
const start = document.querySelector(".startGame");
const box = document.querySelectorAll(".box");
const sketchBox = document.querySelector(".sketch-box");

const startGame = () => {
  let sketchColor = colorInput.value;
  let boxSize = boxSizeInput.value;
  console.log(sketchColor, boxSize);

  for (let i = 0; i < boxSize; i++) {
    document.createElement(div);
    div.classList.add("box");
    sketchBox.appendChild(div);
  }

  colorInput.value = "";
  boxSizeInput.value = "";
};
