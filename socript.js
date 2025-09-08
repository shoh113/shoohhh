let sarlavha = document.getElementById("title");
let ota = document.getElementById("parend");

sarlavha.innerHTML=`<a href="https://www.youtube.com/">Yutub</a>`;

let btnText = prompt("ismingizi kiritin")

let knopka = document.createElement("h2");

knopka.textContent = btnText

ota.appendChild(knopka);