

document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (!menuToggle || !navMenu) {
    alert("ID tidak ketemu");
    return;
  }

  menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
  });
});


// smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// product hover animations
const productCards = document.querySelectorAll(".product-card");
productCards.forEach(card => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-15px)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)";
  });
});

const products = document.querySelectorAll(".detail");

products.forEach(product => {
  const kategori = product.querySelector(".kategori");

  const size = product.querySelector(".size");
  const sizeAnak = product.querySelector(".size-anak-option");

  const sizeDewasaBox = product.querySelector(".size-dewasa");
  const sizeAnakBox = product.querySelector(".size-anak");

  const panjang = product.querySelector(".panjang");
  const material = product.querySelector(".material");
  const price = product.querySelector(".price");

  const basePrice = 65000;

  // FUNCTION HITUNG HARGA
  function updatePrice() {
    let sizePrice = 0;

    if (kategori.value === "dewasa") {
      sizePrice = parseInt(size.value) || 0;
    } else if (kategori.value === "anak") {
      sizePrice = parseInt(sizeAnak.value) || 0;
    }

    const panjangPrice = parseInt(panjang.value) || 0;
    const materialPrice = parseInt(material.value) || 0;

    const total = basePrice + sizePrice + panjangPrice + materialPrice;

    price.textContent = total.toLocaleString("id-ID");
  }

  // SHOW / HIDE
  kategori.addEventListener("change", function () {
    if (this.value === "dewasa") {
      sizeDewasaBox.style.display = "block";
      sizeAnakBox.style.display = "none";
    } else if (this.value === "anak") {
      sizeDewasaBox.style.display = "none";
      sizeAnakBox.style.display = "block";
    }

    updatePrice();
  });

  // EVENT LISTENER
  size.addEventListener("change", updatePrice);
  sizeAnak.addEventListener("change", updatePrice);
  panjang.addEventListener("change", updatePrice);
  material.addEventListener("change", updatePrice);
});``