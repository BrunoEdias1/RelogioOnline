function ateONatalF() {
  let natalDate = new Date(2025, 11, 25, 0, 0, 2, 1000);
  let userDate = new Date();
  let natalMS = natalDate - userDate;
  let totalDay = Number(
    (natalDate - userDate) / (24 * 60 * 60 * 1000)
  ).toFixed();
  let totalHours = Math.floor((natalMS / (1000 * 60 * 60)) % 24);
  let totalMinutes = Math.floor((natalMS / (1000 * 60)) % 60);
  let totalSeconds = Math.floor((natalMS / 1000) % 60);
  let dias = document.querySelector(".natal-dias p");
  let horas = document.querySelector(".natal-horas p");
  let minutos = document.querySelector(".natal-minutos p");
  let segundos = document.querySelector(".natal-segundos p");
  if (totalDay < 10) totalDay = "0" + totalDay;
  if (totalHours < 10) totalHours = "0" + totalHours;
  if (totalMinutes < 10) totalMinutes = "0" + totalMinutes;
  if (totalSeconds < 10) totalSeconds = "0" + totalSeconds;

  dias.textContent = totalDay;
  horas.textContent = totalHours;
  minutos.textContent = totalMinutes;
  segundos.textContent = totalSeconds;
  console.log("funcionou");
}
ateONatalF(); // Chama a função automaticamente quando o usuario entra na pagina
setInterval(ateONatalF, 1000); // adiciona um intervalo de 1000ms (1s) para atualizar a pagina automaticamente, logo evitando a função ser ativada um milhão de vezes sem necessidade. Evitando travamentos em caso de uma pagina muito movimentada!
