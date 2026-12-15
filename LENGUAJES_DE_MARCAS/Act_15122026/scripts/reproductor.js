var medio;
var barra;
var progreso;
var play;
var bucle;
var maximo;

function redimensionaBarra() {
  if (!medio.ended) {
    var total = parseInt(medio.currentTime * maximo / medio.duration);
    progreso.style.width = total + "px";
  } else {
    progreso.style.width = "0px";
    play.value = "\u25BA";
    window.clearInterval(bucle);
  }
}

function desplazarMedio(e) {
  if (!medio.paused && !medio.ended) {
    var ratonX = e.pageX - barra.getBoundingClientRect().left - window.pageXOffset;
    if (ratonX < 0) ratonX = 0;
    if (ratonX > maximo) ratonX = maximo;
    var nuevoTiempo = ratonX * medio.duration / maximo;
    medio.currentTime = nuevoTiempo;
    progreso.style.width = ratonX + "px";
  }
}

function accionPlay() {
  if (!medio.paused && !medio.ended) {
    medio.pause();
    play.value = "\u25BA";
    window.clearInterval(bucle);
  } else {
    medio.play();
    play.value = "||";
    bucle = window.setInterval(redimensionaBarra, 1000);
  }
}

function reiniciarVideo() {
  medio.currentTime = 0;
  progreso.style.width = "0px";
  medio.play();
  play.value = "||";
  window.clearInterval(bucle);
  bucle = window.setInterval(redimensionaBarra, 1000);
}

function retrasarVideo() {
  medio.currentTime = Math.max(0, medio.currentTime - 5);
  redimensionaBarra();
}

function adelantarVideo() {
  medio.currentTime = Math.min(medio.duration || medio.currentTime + 5, medio.currentTime + 5);
  redimensionaBarra();
}

function silenciarVideo() {
  medio.muted = !medio.muted;
  document.getElementById("silenciar").value = medio.muted ? "escuchar" : "silenciar";
}

function bajarVolumen() {
  if (medio.volume > 0) {
    medio.volume = Math.max(0, Math.round((medio.volume - 0.1) * 10) / 10);
  }
}

function subirVolumen() {
  if (medio.volume < 1) {
    medio.volume = Math.min(1, Math.round((medio.volume + 0.1) * 10) / 10);
  }
}

function iniciar() {
  maximo = 700;

  medio = document.getElementById("medio");
  barra = document.getElementById("barra");
  progreso = document.getElementById("progreso");
  play = document.getElementById("play");

  play.addEventListener("click", accionPlay, false);
  document.getElementById("reiniciar").addEventListener("click", reiniciarVideo, false);
  document.getElementById("retrasar").addEventListener("click", retrasarVideo, false);
  document.getElementById("adelantar").addEventListener("click", adelantarVideo, false);
  document.getElementById("silenciar").addEventListener("click", silenciarVideo, false);
  document.getElementById("menosVolumen").addEventListener("click", bajarVolumen, false);
  document.getElementById("masVolumen").addEventListener("click", subirVolumen, false);
  barra.addEventListener("click", desplazarMedio, false);

  medio.addEventListener("ended", function () {
    window.clearInterval(bucle);
    progreso.style.width = "0px";
    play.value = "\u25BA";
  }, false);
}

window.addEventListener("load", iniciar, false);
