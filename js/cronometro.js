// Script de cronometro simples, fiz para testar meus conhecimentos
// Se gostou deixe um comentario positivo no github https://github.com/BrunoEdias1
// Ou me mande uma mensagem no meu linkedin https://www.linkedin.com/in/bruno-edias-675647280/
const tempoJs = document.querySelector(".time");
console.log(tempoJs);
let startTempo = 0;
const coloD = document.querySelector(".colo");

let start_time = 0;
let elapsed = []; // tempoPassado
let co_state = 1; // 1 é pausado 0 é startado
let co_inter; // intervalo

function toTimeFormat(t, format) {
  function addDigit(n) {
    return (n < 10 ? "0" : "") + n;
  }

  let ms = t % 1000; // calculo para milis
  t = (t - ms) / 1000; //calculo para sec
  let sec = t % 60; //retorna os sec
  t = (t - sec) / 60; // calculo para min
  let mim = t % 60; // retorna o min
  let hrs = (t - mim) / 60; //calculo para horas + retorno de horas

  if (format == "hh:mm:ss") {
    // retorna em horas , minutos e segundos
    return addDigit(hrs) + ":" + addDigit(mim) + ":" + addDigit(sec);
  } else if (format === "mm:ss:msms") {
    // retorna em minutos, segundos e milis
    return addDigit(mim) + ":" + addDigit(sec) + ":" + ms;
  }
}

const cronometroOnline = {
  start_stop: function () {
    if (co_state === 0) {
      //mudo o estado do cronometro
      start_time = new Date(); //define a data do inicio do cronometro;
      co_inter = setInterval(() => {
        tempoJs.textContent = toTimeFormat(
          new Date() - start_time + getSum(elapsed),
          "hh:mm:ss"
        );
      }, 1000);
    } else if (co_state === 1) {
      //muda o estado do cronometro (desativando)
      elapsed[elapsed.length] = new Date() - start_time;
      clearInterval(co_inter);
    }
  },
  reset: function () {
    tempoJs.textContent = toTimeFormat(0, "hh:mm:ss");
    clearInterval(co_inter);
    co_state = 1;
    elapsed = []; // Limpa o tempo passado, corrijindo o erro de que ao iniciar, pausar e depois resetar e iniciar novamente o tempo voltava sem estar reiniciado.
  },
  colo: function () {
    coloD.innerHTML =
      "<br><p>" + tempoJs.textContent + "</p><br>" + coloD.innerHTML;
  },
};

const stopStart = document.querySelector(".butaoStopStart");
const resetB = document.querySelector(".butaoReset");
const coloB = document.querySelector(".butaoColo");
stopStart.addEventListener("click", handleClickStStr);
resetB.addEventListener("click", handleReset);
coloB.addEventListener("click", handleColoB);

function handleClickStStr() {
  if (co_state === 1) {
    co_state = 0;
    console.log("startou " + co_state);
    cronometroOnline.start_stop();
    stopStart.textContent = "Pausar";
    return;
  }
  if (co_state === 0) {
    co_state = 1;
    console.log("Parou " + co_state);
    cronometroOnline.start_stop();
    stopStart.textContent = "Iniciar";
    return;
  }
}

function handleReset() {
  if (co_state === 0) handleClickStStr(); // Faz uma verificação se o cronometro está iniciado, se ele estiver, inicia a função;
  cronometroOnline.reset();
}

function handleColoB() {
  if (co_state === 1) return false; //Prevenção de erro/SPAM: Verifica se o cronometro está pausado
  if (tempoJs.innerHTML === "00:00:00") return false; //Prevenção de erro/SPAM: Verifica se o cronometro está zerado (00:00:00)
  cronometroOnline.colo();
}

function getSum(arr) {
  //Recebe um array e faz a soma do valor recebido por ela para fazer conseguirmos formar o tempo pasado
  let a = 0;
  for (let i = 0; i < arr.length; i++) {
    a += arr[i];
  }
  return a;
}

//Prometo no final de todo o projeto eu transformar isso em uma classe
