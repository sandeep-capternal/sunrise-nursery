document.addEventListener("DOMContentLoaded", function () {
  const carouselContainer = document.querySelector(".carousel-images");
  let images = Array.from(carouselContainer.children); // Get all image elements

  function updateCarousel() {
    images.forEach((img, index) => {
      img.classList.remove("active");
      let imgElement = img.querySelector("img");

      if (index === 2) {
        img.classList.add("active");
        imgElement.style.width = "515px";
        imgElement.style.height = "418px";
      } else {
        imgElement.style.width = "153px";
        imgElement.style.height =
          index === 1 || index === 3 ? "400px" : "347px";
      }
    });

    // Update the DOM order for infinite effect
    carouselContainer.innerHTML = "";
    images.forEach((img) => carouselContainer.appendChild(img));
  }

  images.forEach((img) => {
    img.addEventListener("click", function () {
      const clickedIndex = images.indexOf(img);

      while (clickedIndex !== 2) {
        if (clickedIndex > 2) {
          images.unshift(images.pop()); // Rotate left (counterclockwise)
        } else {
          images.push(images.shift()); // Rotate right (clockwise)
        }
      }

      updateCarousel();
    });
  });

  updateCarousel(); // Initialize the carousel
});
