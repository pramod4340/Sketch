const container = document.querySelector(".container");
const colorInput = document.querySelector(".colorInput");
const changeColorInput = document.querySelector(".changeColorInput");
const boxSizeInput = document.querySelector(".boxSizeInput");
const resetSketch = document.querySelector(".resetSketch");
const reset = document.querySelector(".reset");
const start = document.querySelector(".startGame");
const sketchBox = document.querySelector(".sketch-box");

let sketchColor = "";

const startGame = () => {
  let boxSize = boxSizeInput.value;
  sketchColor = colorInput.value || "black";

  for (let i = 0; i < boxSize * 64; i++) {
    const div = document.createElement("div");
    div.classList.add("box");

    div.addEventListener("mouseover", () => {
      div.style.backgroundColor = sketchColor;
    });

    sketchBox.appendChild(div);
  }

  boxSizeInput.value = "";
};

start.addEventListener("click", () => {
  if (boxSizeInput.value === "") {
    alert("Please Enter the required fields");
  } else {
    start.classList.add("hidden");
    boxSizeInput.classList.add("hidden");
    colorInput.classList.add("hidden");
    resetSketch.classList.remove("hidden");
    reset.classList.remove("hidden");
    changeColorInput.classList.remove("hidden");

    startGame();
  }
});

resetSketch.addEventListener("click", () => {
  const boxes = document.querySelectorAll(".box");
  boxes.forEach((e) => {
    e.style.backgroundColor = "white";
  });
});

changeColorInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sketchColor = changeColorInput.value;
    changeColorInput.value = "";
  }
});
