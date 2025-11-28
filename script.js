// =========================
// LOAD BERITA
// =========================

const newsList = document.getElementById("news-list");
const judulSection = document.getElementById("judul-section");

// Fungsi menampilkan berita per kategori
function tampilkanBerita(kategori) {
    const data = beritaData[kategori];

    judulSection.textContent = kategori.replace("-", " ").toUpperCase();
    newsList.innerHTML = "";

    data.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("news-card");

        card.innerHTML = `
        <img src="${item.img}" alt="">
        <div class="text">
        <h3>${item.judul}</h3>
        <p class="deskripsi">${item.deskripsi}</p>
        <a href="berita.html?id=${item.id}" class="btn-news">Baca Selengkapnya →</a>
    </div>
`;


        newsList.appendChild(card);
    });
}

// EVENT MENU KATEGORI
document.querySelectorAll(".navbar a").forEach(menu => {
    menu.addEventListener("click", () => {
        const kategori = menu.getAttribute("data-kategori");
        tampilkanBerita(kategori);
    });
});

// DEFAULT LOAD
tampilkanBerita("hari-ini");



// =========================
// FITUR PENCARIAN
// =========================

const searchInput = document.getElementById("search-input");

searchInput.addEventListener("keyup", function () {
    const keyword = searchInput.value.toLowerCase();

    const semuaData = Object.values(beritaData).flat();

    const hasil = semuaData.filter(item =>
        item.judul.toLowerCase().includes(keyword) ||
        item.deskripsi.toLowerCase().includes(keyword)
    );

    if (keyword === "") {
        tampilkanBerita("hari-ini");
        return;
    }

    newsList.innerHTML = "";
    judulSection.textContent = `HASIL PENCARIAN: "${keyword}"`;

    hasil.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("news-card");

        card.innerHTML = `
            <img src="${item.img}" alt="">
            <div class="text">
                <h3>${item.judul}</h3>
                <p>${item.deskripsi}</p>
                <a href="berita.html?id=${item.id}" class="btn-news">Baca Selengkapnya →</a>
            </div>
        `;

        newsList.appendChild(card);
    });
});



// =========================
// MODE (DARK / LIGHT)
// =========================

const modeBtn = document.getElementById("mode-btn");
const logoText = document.querySelector(".logo .red"); // bagian "Nusantara"

modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Ganti icon
    if (document.body.classList.contains("dark-mode")) {
        modeBtn.textContent = "☀️";

        // Ubah warna tulisan "Nusantara" agar terlihat di mode gelap
        if (logoText) logoText.style.color = "white";
    } else {
        modeBtn.textContent = "🌙";

        // Kembalikan warna merah
        if (logoText) logoText.style.color = "red";
    }
});
