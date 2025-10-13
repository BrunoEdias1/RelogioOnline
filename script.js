const hours = document.querySelector(".horas p");
const min = document.querySelector(".minutos p");
const sec = document.querySelector(".segundos p");

console.log();

const relogioOnline = setInterval(function time() {
  let dateToday = new Date();
  let hoursToday = dateToday.getHours().toString().padStart(2, "0");
  let minToday = dateToday.getMinutes().toString().padStart(2, "0");
  let secToday = dateToday.getSeconds().toString().padStart(2, "0");
  //if (minToday < 10) minToday = "0" + minToday;

  hours.textContent = String(hoursToday);
  min.textContent = String(minToday);
  sec.textContent = String(secToday);
});
