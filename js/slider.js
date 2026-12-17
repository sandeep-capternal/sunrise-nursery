document.addEventListener("DOMContentLoaded", function () {
  const slider = document.querySelector(".slider");
  const images = document.querySelectorAll(".slider img");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightbox = new bootstrap.Modal(document.getElementById("lightbox"));

  let index = 0;
  const totalImages = images.length;
  const imagesPerSlide = 2; // Show only 2 images at a time

  // Clone images for smooth infinite loop
  images.forEach((img) => {
    const clone = img.cloneNode(true);
    slider.appendChild(clone);
  });

  const slideImages = () => {
    index++;
    // Ensure only 2 images are visible at a time
    if (index >= totalImages) {
      index = 0; // Reset to first image when reaching the end
    }

    slider.style.transition = "transform 1s ease-in-out";
    slider.style.transform = `translateX(-${index * (100 / imagesPerSlide)}%)`;
  };

  setInterval(slideImages, 3000);

  // Lightbox functionality
  document.querySelectorAll(".slider img").forEach((img) => {
    img.addEventListener("click", function () {
      lightboxImg.src = this.src;
      lightboxImg.style.maxWidth = "90%"; // Set max width for responsiveness
      lightboxImg.style.maxHeight = "80vh"; // Prevent overflow
      lightbox.show();
    });
  });

  // Close the modal when clicking outside the image (Bootstrap's default behavior)
  const modalElement = document.getElementById("lightbox");
  modalElement.addEventListener("hidden.bs.modal", function () {
    // Optionally reset the image size when closing the modal (for a cleaner look)
    lightboxImg.style.maxWidth = "";
    lightboxImg.style.maxHeight = "";
  });
});
