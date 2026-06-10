const filters = document.querySelectorAll(".filter");
const shots = document.querySelectorAll(".shot");
const previewButtons = document.querySelectorAll("[data-preview]");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".close");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach((item) => item.classList.toggle("active", item === button));
    shots.forEach((shot) => {
      const show = filter === "all" || shot.classList.contains(filter);
      shot.classList.toggle("hidden", !show);
    });
  });
});

function openPreview(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || "作品预览";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lock");
  closeButton.focus();
}

function closePreview() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock");
  lightboxImg.src = "";
}

previewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    openPreview(button.dataset.preview, image ? image.alt : "");
  });
});

closeButton.addEventListener("click", closePreview);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closePreview();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closePreview();
  }
});
