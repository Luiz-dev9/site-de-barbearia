

//funçao de Abrir ou fecha o menu (usado no mobile)
function toggleMenu() {
  const menu = document.getElementById("navMenu");
  menu.classList.toggle("open");
}

// Carrossel manual dos cortes do barbeiro
let currentIndex = 0;
const slide = document.querySelector(".carrossel-slide");
const images = document.querySelectorAll(".carrossel-slide img");
const totalImages = images.length;

function updateCarousel() {
  const offset = -currentIndex * images[0].clientWidth;
  slide.style.transform = `translateX(${offset}px)`;
}

// Navegação dos botões
document.getElementById("prevBtn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + totalImages) % totalImages;
  updateCarousel();
});

document.getElementById("nextBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % totalImages;
  updateCarousel();
});

// Garante que o carrossel se ajuste ao redimensionar a tela
window.addEventListener("resize", updateCarousel);

// Carrossel automático com Swiper (ex: depoimentos)
const swiper = new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 5000,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
});

const depoimentos = {
  comentario: "O melhor barbeiro da região",
  estrelas: "⭐⭐⭐⭐⭐",
  nome: "luiz fernano",
  tempo: "há 2anos"
}

let index = 0;

  function mostrarDepoimento() {
    const dep = depoimentos[index];
    document.getElementById("comentario").textContent = `"${dep.comentario}"`;
    document.getElementById("estrelas").textContent = dep.estrelas;
    document.getElementById("nome").textContent = dep.nome;
    document.getElementById("tempo").textContent = dep.tempo;

    index = (index + 1) % depoimentos.length; // Vai para o próximo
  }

  // Mostrar o primeiro
  mostrarDepoimento();

  // Trocar a cada 5 segundos
  setInterval(mostrarDepoimento, 5000);
