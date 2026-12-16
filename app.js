// AI-assisted (ChatGPT), checked by me: fetch, render, search and category filtering.
"use strict";

const productGrid = document.getElementById("product-grid");
const statusMessage = document.getElementById("status");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");

let products = [];
let selectedCategory = "All";

const formatPrice = (price) =>
  price.toLocaleString("en-IN", { style: "currency", currency: "INR" });

function renderProducts() {
  const searchText = searchInput.value.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });

  productGrid.replaceChildren();
  resultCount.textContent =
    `Showing ${filteredProducts.length} of ${products.length} products`;

  if (filteredProducts.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No products match your search.";
    productGrid.appendChild(message);
    return;
  }

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = `https://placehold.co/300x200?text=${encodeURIComponent(product.id)}`;
    image.alt = product.name;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = product.category;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(product.price);

    card.append(image, name, category, price);

    if (!product.inStock) {
      const stock = document.createElement("p");
      stock.className = "stock";
      stock.textContent = "Out of stock";
      card.appendChild(stock);
    }

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.textContent = "Add to cart";
    addButton.disabled = !product.inStock;
    addButton.addEventListener("click", () => {
      if (typeof addToCart === "function") addToCart(product);
    });
    card.appendChild(addButton);
    productGrid.appendChild(card);
  });
}

filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;
  filterButtons.querySelectorAll("button").forEach((categoryButton) => {
    categoryButton.setAttribute(
      "aria-pressed",
      String(categoryButton === button)
    );
  });
  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

async function loadProducts() {
  statusMessage.textContent = "Loading products…";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    products = await response.json();
    statusMessage.textContent = "";
    renderProducts();
  } catch (error) {
    console.error("Could not load products:", error);
    statusMessage.textContent =
      "Sorry, products could not be loaded. Please refresh.";
    resultCount.textContent = "Showing 0 of 0 products";
    productGrid.replaceChildren();
  }
}

loadProducts();
