const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.hidden = true;
lightbox.innerHTML = `
  <button class="lightbox-close" type="button" aria-label="원본 이미지 닫기">×</button>
  <figure class="lightbox-panel">
    <img class="lightbox-image" src="" alt="">
    <figcaption class="lightbox-caption"></figcaption>
  </figure>
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const closeButton = lightbox.querySelector(".lightbox-close");

function openOriginalImage(link) {
  const previewImage = link.querySelector("img");
  const label = previewImage?.alt || link.getAttribute("aria-label") || "원본 이미지";

  lightboxImage.src = link.getAttribute("href");
  lightboxImage.alt = label;
  lightboxCaption.textContent = label;
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
}

function closeOriginalImage() {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.classList.remove("lightbox-open");
}

document.addEventListener("click", (event) => {
  const link = event.target.closest(".original-link, .news-arrow");

  if (!link) {
    return;
  }

  event.preventDefault();
  openOriginalImage(link);
});

closeButton.addEventListener("click", closeOriginalImage);

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeOriginalImage();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) {
    closeOriginalImage();
  }
});
