/* =========================================
1. DATA PRODUK & ADD-ONS
   ========================================= */
const products = [
  {
    id: 1,
    name: "Lumpia Smoked Beef",
    desc: "Lumpia dengan isian smoked beef + macaroni + sayur + jagung + timun.",
    price: 12000,
    inStock: true,
    img: "images/lumpia patty.jpeg"
  },
  {
    id: 2,
    name: "Lumpia Beef Patty",
    desc: "Lumpia dengan isian daging beef patty + macaroni + sayur + jagung + timun.",
    price: 15000,
    inStock: true,
    img: "images/lumpia beef.jpeg"
  },
  {
    id: 3,
    name: "Lumpia Beef Spesial",
    desc: "Varian lumpia beef patty + telor + macaroni + sayur + jagung + timun.",
    price: 18000,
    inStock: true,
    img: "images/lumpia spesial.jpeg"
  }
];

const addons = [
  { id: "extra_sauce", name: "Ekstra Saus", price: 2000 },
  { id: "mix_sauce", name: "Mix 2 Saus", price: 3000 },
  { id: "double_beef", name: "Double Beef", price: 6000 }
];

function formatRupiah(num) {
  return "Rp " + Number(num).toLocaleString("id-ID");
}

/* =========================================
2. SISTEM NAVIGASI SLIDE (MULTI-PAGE)
   ========================================= */
function navigateTo(pageName) {
  document.querySelectorAll(".page-section").forEach((sec) => {
    sec.classList.remove("active");
  });

  const target = document.getElementById("page-" + pageName);
  if (target) {
    target.classList.add("active");
  }

  // Update status aktif pada tombol navigasi desktop & mobile
  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageName);
  });

  // Tutup menu mobile jika sedang terbuka
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenu) {
    mobileMenu.classList.remove("open");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMobileMenu() {
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenu) {
    mobileMenu.classList.toggle("open");
  }
}

/* =========================================
3. RENDER KARTU MENU & PIL ADD-ONS
   ========================================= */
function renderMenu() {
  const container = document.getElementById("menu-cards-container");
  if (container) {
    container.innerHTML = products.map((p) => `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="stock-pill ${p.inStock ? "" : "out"}">
            ${p.inStock ? "TERSEDIA" : "STOK HABIS"}
          </span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-footer">
            <span class="product-price">${formatRupiah(p.price)}</span>
          </div>
        </div>
      </div>
    `).join("");
  }

  const addonsInfo = document.getElementById("addons-info-list");
  if (addonsInfo) {
    addonsInfo.innerHTML = addons.map((a) => `
      <span class="info-pill">${a.name} (+${formatRupiah(a.price)})</span>
    `).join("");
  }
}

// INISIALISASI SAAT HALAMAN DIMUAT
document.addEventListener("DOMContentLoaded", () => {
  renderMenu();
});