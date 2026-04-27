let score = 0;

const scoreDisplay = document.getElementById("score");
const button = document.getElementById("clickBtn","boutique","succes");

button.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;
  
});
setInterval(() => {
  score += 1;
  scoreDisplay.textContent = score;
}, 10000);
const upgradeBtn = document.createElement("button");
upgradeBtn.textContent = "Upgrade (coût: 10)";
document.body.appendChild(upgradeBtn);

upgradeBtn.addEventListener("click", () => {
  
  if (score >= 10) {
    score -= 10;
    power++;
    scoreDisplay.textContent = score;
  }
});
