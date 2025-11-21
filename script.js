// daftar nama file yang sesuai dengan folder images
const cardImages = {
    "The Fool": "the_fool.jpg",
    "The Magician": "the_magician.webp",
    "The High Priestess": "the_high_priestess.webp",
    "The Empress": "the_empress.webp",
    "The Emperor": "the_emperor.webp",
    "The Hierophant": "the_hierophant.webp",
    "The Chariot": "the_chariot.webp",
    "Strength": "strength.webp",
    "Justice": "justice.webp",
    "Temperance": "temperance.webp",
    "Death": "death.webp",
    "The Hermit": "hermit.webp",
    "The Devil": "the_devil.webp",
    "The Lovers": "the_lovers.webp",
    "The Hanged Man": "the_hanged_man.webp",
    "Wheel of Fortune": "wheel_of_fortune.webp",
    "The Tower": "the_tower.webp",
    "The Star": "the_star.webp"
};

// fungsi ambil gambar
function getCardImage(name) {
    let file = cardImages[name];
    if (!file) return null;
    return "images/" + file;
}

// klik kartu → muncul modal gambar
document.querySelectorAll(".card-item").forEach(card => {
    card.addEventListener("click", function() {
        const name = this.dataset.name;
        const img = getCardImage(name);

        const modalImg = document.getElementById("modalImage");
        const modalTitle = document.getElementById("modalTitle");

        modalTitle.textContent = name;

        if (img) {
            modalImg.src = img;
            modalImg.alt = name;
        } else {
            modalImg.src = "";
            modalImg.alt = "Gambar tidak ditemukan";
        }

        document.getElementById("cardModal").style.display = "block";
    });
});

// tombol tutup modal
document.getElementById("closeModal").addEventListener("click", () => {
    document.getElementById("cardModal").style.display = "none";
});
