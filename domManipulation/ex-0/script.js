const form = document.getElementById("imageForm");
const gallery = document.getElementById("gallery");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxDesc = document.getElementById("lightboxDesc");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const closeBtn = document.getElementById("close");

let images = [];
let currentIndex = 0;

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const url = imageUrl.value;
    const desc = imageDesc.value;

    images.push({ url, desc });
    renderGallery();

    form.reset();
});


function renderGallery() {
    gallery.innerHTML = "";

    images.forEach((img, index) => {
        const card = document.createElement("div");
        card.className = "image-card";

        const image = document.createElement("img");
        image.src = img.url;
        image.alt = img.desc;

        image.addEventListener("click", () => openLightbox(index));

        const delBtn = document.createElement("button");
        delBtn.textContent = "X";
        delBtn.addEventListener("click", () => {
            images.splice(index, 1);
            renderGallery();
        });

        card.append(image, delBtn);
        gallery.append(card);
    });
}


function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.remove("hidden");
}

function updateLightbox() {
    lightboxImage.src = images[currentIndex].url;
    lightboxDesc.textContent = images[currentIndex].desc;
}

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateLightbox();
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateLightbox();
});

closeBtn.addEventListener("click", () => {
    lightbox.classList.add("hidden");
});