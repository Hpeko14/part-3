// GALLERY DATA
const galleryData = [
  {
    src: "Images/Safe.jpg",
    alt: "Photo of a safe",
    title: "We unlock safes",
  },
  {
    src: "Images/Door knob.jpg",
    alt: "Photo of a door knob",
    title: "Changing the locks in your home? We can assist with that too.",
  },
  {
    src: "Images/Door.jpg",
    alt: "Photo of a locked door",
    title: "Lost your keys? We can open locked doors safely and quickly.",
  },
  {
    src: "Images/Vehicle.jpg",
    alt: "Photo of a bakkie",
    title: "Misplaced your car keys or locked them inside? We've got you covered.",
  },
  
];

// GALLERY LIGHTBOX
let currentImageIndex = 0;
let galleryImages = [];

function loadGallery() {
  const container = document.getElementById("galleryContainer");
  galleryImages = galleryData;

  container.innerHTML = galleryImages
    .map(
      (img, index) => `
    <div class="gallery-item animate-on-scroll" onclick="openLightboxGallery(${index})">
      <img src="${img.src}" alt="${img.alt}" loading="lazy" />
      <div class="gallery-overlay">
        <h3>${img.title}</h3>
      </div>
    </div>
  `
    )
    .join("");
}

function openLightbox(src, caption) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightboxImage");
  const captionEl = document.getElementById("lightboxCaption");

  img.src = src;
  img.alt = caption;
  captionEl.textContent = caption;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function openLightboxGallery(index) {
  currentImageIndex = index;
  const img = galleryImages[index];
  openLightbox(img.src, img.title);
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("active");
  document.body.style.overflow = "auto";
}

function navigateLightbox(direction) {
  if (galleryImages.length === 0) return;

  currentImageIndex += direction;
  if (currentImageIndex < 0) currentImageIndex = photosImages.length - 1;
  if (currentImageIndex >= photosImages.length) currentImageIndex = 0;

  const img = photosImages[currentImageIndex];
  document.getElementById("lightboxImage").src = img.src;
  document.getElementById("lightboxImage").alt = img.alt;
  document.getElementById("lightboxCaption").textContent = img.title;
}

// LIGHTBOX CONTROLS
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => navigateLightbox(-1));
document.getElementById("lightboxNext").addEventListener("click", () => navigateLightbox(1));
document.getElementById("lightbox").addEventListener("click", (e) => {
  if (e.target.id === "lightbox") closeLightbox();
});

// KEYBOARD NAVIGATION
document.addEventListener("keydown", (e) => {
  if (!document.getElementById("lightbox").classList.contains("active")) return;

  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") navigateLightbox(-1);
  if (e.key === "ArrowRight") navigateLightbox(1);
});

// SCROLL ANIMATIONS
function setupScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".animate-on-scroll").forEach((el) => {
    observer.observe(el);
  });
}

// INITIALIZE
document.addEventListener("DOMContentLoaded", () => {
  loadGallery();
  setupScrollAnimations();
});