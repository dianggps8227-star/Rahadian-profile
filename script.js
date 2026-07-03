// =======================
// WEBSITE PROFIL RAHADIAN
// script.js
// =======================

// Efek mengetik
const teks = "Selamat Datang di Website Rahadian";
const judul = document.querySelector("header h1");

judul.innerHTML = "";

let index = 0;

function ketik() {
    if (index < teks.length) {
        judul.innerHTML += teks.charAt(index);
        index++;
        setTimeout(ketik, 80);
    }
}

ketik();

// Tombol WA
document.getElementById("wa").onclick = bukaWA;
document.getElementById("wa2").onclick = bukaWA;

function bukaWA() {

    window.open(
        "https://wa.me/qr/H4ZQRENBKCSXI1",
        "_blank"
    );

}

// Animasi saat scroll
const semuaSection =
document.querySelectorAll("section");

semuaSection.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "1s";

});

function animasiScroll() {

    semuaSection.forEach(section => {

        const posisi =
        section.getBoundingClientRect().top;

        if (posisi < window.innerHeight - 100) {

            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";

        }

    });

}

window.addEventListener(
"scroll",
animasiScroll
);

animasiScroll();

// Popup Galeri

const gambar =
document.querySelectorAll(".galeri img");

gambar.forEach(img=>{

img.addEventListener("click",()=>{

window.open(img.src,"_blank");

});

});

console.log("Website Rahadian berhasil dimuat.");