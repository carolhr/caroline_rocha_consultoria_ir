document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. Menu Lateral Retrátil
     ========================================================= */
  const menuToggle = document.getElementById("menu-toggle");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebar-overlay");
  const navLinks = document.querySelectorAll(".nav-link");

  function toggleMenu(forceClose = false) {
    const isOpen = sidebar.classList.contains("open");
    if (forceClose || isOpen) {
      sidebar.classList.remove("open");
      menuToggle.classList.remove("open");
      overlay.classList.remove("active");
    } else {
      sidebar.classList.add("open");
      menuToggle.classList.add("open");
      overlay.classList.add("active");
    }
  }

  menuToggle.addEventListener("click", () => toggleMenu());
  overlay.addEventListener("click", () => toggleMenu(true));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
      toggleMenu(true);
    });
  });

  /* =========================================================
     2. Carrossel com Transição Automática
     ========================================================= */
  const track = document.getElementById("carousel-track");
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  const carouselWrapper = document.getElementById("carousel-wrapper");

  let currentIndex = 0;
  const totalSlides = slides.length;
  const autoPlayDelay = 4500; // 4.5 segundos por slide
  let autoPlayTimer = null;

  function goToSlide(index) {
    if (index < 0) {
      currentIndex = totalSlides - 1;
    } else if (index >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentIndex);
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, autoPlayDelay);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  prevBtn.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
    startAutoPlay();
  });

  nextBtn.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
    startAutoPlay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const targetIndex = Number(dot.getAttribute("data-index"));
      goToSlide(targetIndex);
      startAutoPlay();
    });
  });

  // Pausa ao passar o mouse para facilitar a leitura e retoma ao sair
  carouselWrapper.addEventListener("mouseenter", stopAutoPlay);
  carouselWrapper.addEventListener("mouseleave", startAutoPlay);

  startAutoPlay();

  /* =========================================================
     3. Formulário Inicial -> Redireciona para WhatsApp
     ========================================================= */
  const leadForm = document.getElementById("lead-form");

  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const perfil = document.getElementById("perfil").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    let textoWhatsApp = `Olá Caroline! Vim pelo seu site e gostaria de solicitar uma triagem para o meu Imposto de Renda.%0A%0A`;
    textoWhatsApp += `*Nome:* ${encodeURIComponent(nome)}%0A`;
    textoWhatsApp += `*Perfil:* ${encodeURIComponent(perfil)}`;

    if (mensagem) {
      textoWhatsApp += `%0A*Observação:* ${encodeURIComponent(mensagem)}`;
    }

    const url = `https://wa.me/5511953740858?text=${textoWhatsApp}`;
    window.open(url, "_blank", "noopener");
  });
});
