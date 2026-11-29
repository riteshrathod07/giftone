// ======================================
// ELEMENTS
// ======================================

const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");
const openGift = document.getElementById("openGift");

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");


// ======================================
// OPEN THE BIRTHDAY GIFT
// ======================================

openGift.addEventListener("click", () => {

    openGift.disabled = true;

    opening.style.transition = "opacity 1s ease";
    opening.style.opacity = "0";

    setTimeout(() => {

        opening.classList.add("hidden");
        mainContent.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

        revealGallery();

    }, 1000);

});


// ======================================
// REVEAL PHOTO CARDS
// ======================================

function revealGallery() {

    const cards = document.querySelectorAll(".photo-card");

    if (!("IntersectionObserver" in window)) {

        cards.forEach(card => {
            card.classList.add("visible");
            card.style.opacity = "1";
        });

        return;

    }

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    cards.forEach(card => {
        observer.observe(card);
    });

}


// ======================================
// IMAGE LIGHTBOX
// ======================================

const photos = document.querySelectorAll(".photo-wrap img");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        lightboxImage.src = photo.src;

        lightbox.classList.remove("hidden");

        document.body.style.overflow = "hidden";

    });

});


function closeViewer() {

    lightbox.classList.add("hidden");

    lightboxImage.src = "";

    document.body.style.overflow = "";

}


closeLightbox.addEventListener("click", closeViewer);


lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeViewer();
    }

});


document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeViewer();
    }

});


// ======================================
// FINAL BIRTHDAY SURPRISE
// ======================================

surpriseBtn.addEventListener("click", () => {

    surpriseBtn.disabled = true;

    surpriseBtn.style.transition = "opacity .5s ease";
    surpriseBtn.style.opacity = "0";

    setTimeout(() => {

        surpriseBtn.classList.add("hidden");

        surpriseMessage.classList.remove("hidden");

        surpriseMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 500);

});


// ======================================
// HANDLE MISSING PHOTOS
// ======================================

photos.forEach(photo => {

    photo.addEventListener("error", () => {

        photo.alt = "Image not found. Check the filename.";

        photo.style.background = "#eadbd0";

    });

});