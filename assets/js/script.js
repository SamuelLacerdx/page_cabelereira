const imagens = [
    "./assets/image/salao_beleza_2.png",
    "./assets/image/salao_beleza_3.png",

]

const imgElemento = document.getElementById("imagem-carrosel");
let indiceAtual = 0;

function mudarFoto() {
  indiceAtual =  indiceAtual + 1;

  if (indiceAtual >= imagens.length) {
    indiceAtual = 0;
  }

  imgElemento.src = imagens[indiceAtual];

}

setInterval(mudarFoto, 3000);