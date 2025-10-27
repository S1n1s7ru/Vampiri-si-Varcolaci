function startBattle() {
  // Obține puterea și monedele
  const player1Power = parseInt(document.getElementById("player1-power").textContent);
  const player2Power = parseInt(document.getElementById("player2-power").textContent);

  // Calcularea câștigătorului
  const battleResult = player1Power > player2Power ? "VampirX a câștigat!" : "VarcolacY a câștigat!";
  const winner = player1Power > player2Power ? "player1" : "player2";
  
  // Modificăm animatia
  document.querySelector(`#${winner} .avatar`).classList.add("battle-animation");
  
  // Actualizarea monedelor
  updateCoins(winner);

  // Arătăm rezultatul bătăliei
  document.getElementById("battle-result").innerHTML = `<h3>${battleResult}</h3>`;
  setTimeout(() => {
    document.querySelector(`#${winner} .avatar`).classList.remove("battle-animation");
  }, 500);
}

function updateCoins(winner) {
  // Actualizează monedele câștigătorului
  const winnerCoinsElement = document.getElementById(`${winner}-coins`);
  let winnerCoins = parseInt(winnerCoinsElement.textContent);
  winnerCoins += 50;  // Câștigă 50 de monede
  winnerCoinsElement.textContent = winnerCoins;
}