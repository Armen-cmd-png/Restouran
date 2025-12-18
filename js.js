const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
  menuBtn.innerHTML = nav.classList.contains("active")
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

const modal = document.getElementById("foodModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const closeBtn = document.querySelector(".close");

const hamburgerImages = document.querySelectorAll(".right-side-image img");

function openModal() {
  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}

hamburgerImages.forEach((img) => {
  img.addEventListener("click", () => {
    modalImage.src = img.src;

    modalTitle.textContent = "Гамбургер мини";
    modalPrice.textContent = "220 ₽";

    openModal();
  });
});

closeBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

const sliderTrack = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");
let currentSlide = 0;

function updateSlider() {
  sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

  slides.forEach((slide, index) => {
    slide.classList.toggle("active", index === currentSlide);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

function goToSlide(slideIndex) {
  currentSlide = slideIndex;
  updateSlider();
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  updateSlider();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateSlider();
}

prevBtn.addEventListener("click", prevSlide);

nextBtn.addEventListener("click", nextSlide);

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    goToSlide(index);
  });
});

function autoSlide() {
  autoSlideInterval = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlide();
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

autoSlide();
updateSlider();

const broneLinks = document.querySelectorAll('a[href="#brone"]');
const broneButtons = document.querySelectorAll("#brone");
const broneModal = document.getElementById("broneModal");
const closeBroneBtn = broneModal.querySelector(".close");

function openBroneModal() {
  broneModal.style.display = "block";
}

function closeBroneModal() {
  broneModal.style.display = "none";
}

broneLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    openBroneModal();

    if (nav.classList.contains("active")) {
      nav.classList.remove("active");
      menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
  });
});

broneButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();
    openBroneModal();
  });
});

closeBroneBtn.addEventListener("click", closeBroneModal);

broneModal.addEventListener("click", (event) => {
  if (event.target === broneModal) {
    closeBroneModal();
  }
});
