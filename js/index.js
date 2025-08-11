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
