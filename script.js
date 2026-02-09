const gallery = document.querySelector(".gallery")
const galleryItem = document.querySelectorAll(".gallery-item")
const lightbox = document.querySelector(".lightbox")
let lightboxImage = document.querySelector("#lightbox-image")
const closeBtn = document.querySelector("#close-btn")


galleryItem.forEach(image => {
  image.addEventListener("click", () => {
    let fullSizeSrc = image.src.replace("-thumbnail", "")
    lightboxImage.src = fullSizeSrc
    lightbox.style.display = "flex"
    gallery.style.display = "none"
    // console.log(fullSizeSrc)
  })
})

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none"
  gallery.style.display = "grid"
})
