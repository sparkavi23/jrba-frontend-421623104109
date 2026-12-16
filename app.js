
"use strict";

const productGrid = document.getElementById("product-grid");
const statusMessage = document.getElementById("status");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterButtons = document.getElementById("filter-buttons");

let products = [];
let selectedCategory = "All";

// Format price in Indian Rupees
function formatPrice(price) {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}

// Display products
function renderProducts() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredProducts = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productGrid.replaceChildren();

    resultCount.textContent =
        `Showing ${filteredProducts.length} of ${products.length} products`;

    if (filteredProducts.length === 0) {
        statusMessage.textContent = "No products found.";
        return;
    }

    statusMessage.textContent = "";

    filteredProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = `https://placehold.co/400x250/e9f3df/245c38?text=${encodeURIComponent(product.name)}`;
        image.alt = product.name;

        image.onerror = function () {
            this.style.display = "none";
        };

        const name = document.createElement("h3");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.className = "category";
        category.textContent = product.category;

        const price = document.createElement("p");
        price.className = "price";
        price.textContent = formatPrice(product.price);

        const addButton = document.createElement("button");
        addButton.type = "button";

        if (product.inStock) {
            addButton.textContent = "Add to Cart";

            addButton.addEventListener("click", function () {
                addToCart(product);
            });
        } else {
            addButton.textContent = "Out of Stock";
            addButton.disabled = true;

            const stock = document.createElement("p");
            stock.className = "stock";
            stock.textContent = "Currently unavailable";

            card.append(image, name, category, price, stock, addButton);
            productGrid.appendChild(card);
            return;
        }

        card.append(image, name, category, price, addButton);
        productGrid.appendChild(card);
    });
}

// Category filter
filterButtons.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-category]");

    if (!button) return;

    selectedCategory = button.dataset.category;

    filterButtons.querySelectorAll("button").forEach(categoryButton => {
        categoryButton.setAttribute(
            "aria-pressed",
            String(categoryButton === button)
        );
    });

    renderProducts();
});

// Product search
searchInput.addEventListener("input", renderProducts);

// Load product JSON
async function loadProducts() {
    statusMessage.textContent = "Loading products...";

    try {
        const response = await fetch("./products.json");

        if (!response.ok) {
            throw new Error("Unable to load products");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid product data");
        }

        products = data;

        statusMessage.textContent = "";

        renderProducts();

    } catch (error) {
        console.error("Product loading error:", error);

        statusMessage.textContent =
            "Sorry, products could not be loaded. Please refresh the page.";

        resultCount.textContent = "Showing 0 of 0 products";
        productGrid.replaceChildren();
    }
}

// Start application
loadProducts();
