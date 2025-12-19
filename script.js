const boxes = document.querySelectorAll(".box");

let numbers = [];
for (let i = 1; i <= 6; i++) {
  numbers.push(i, i);
}
numbers.sort(() => Math.random() - 0.5);

boxes.forEach((box, index) => {
  box.dataset.number = numbers[index];
  box.textContent = "";
});
let firstBox = null;
let secondBox = null;
let lock = false;

boxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    if (lock) return;
    if (box === firstBox) return;
    if (box.dataset.matched === true) return;
    box.textContent = box.dataset.number;
    if (!firstBox) {
      firstBox = box;
    } else {
      secondBox = box;
      lock = true;
      if (firstBox.dataset.number === secondBox.dataset.number) {
        firstBox.dataset.matched = "true";
        secondBox.dataset.matched = "true";
        resetTurn();
      } else {
        setTimeout(() => {
          firstBox.textContent = "";
          secondBox.textContent = "";
          resetTurn();
        }, 800);
      }
    }
  });
});
const resetTurn = () => {
  firstBox = null;
  secondBox = null;
  lock = false;
};
