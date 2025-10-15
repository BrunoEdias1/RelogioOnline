// const task = setInterval((task) => {
//   console.log("taskCompleta");
// }, );
let form = document.getElementById("timer").value;

console.log(form);
const tempoJs = document.querySelector(".testando");
let startTempo = 0;

let reqTempo;
let totalTempo;
let elapTempo;
let timerInter;
function startT() {
  startTempo = new Date();
  reqTempo = form;
  console.log(reqTempo);
  timerInter = setInterval(function () {
    elapTempo = new Date() - startTempo; //Conta o tempo que foi passando desde o inicio (StartT)
    tempoJs.textContent = reqTempo - elapTempo + 1000;
    // console.log(reqTempo);
    if (elapTempo >= reqTempo) {
      clearInterval();
      tempoJs.textContent = 0;
    }
  }, 0);
}
startT();

let start_time = 0;
let elapsed = [];
let spw_state = 0;
let spw_inter;

let relogio = {
  start: function () {
    setInterval(() => {
      if (form > 0) {
        form = form - 60 * 1000;
        console.log(form);
      }
    });
    return console.log(form);
  },
};

console.log(relogio.start());
