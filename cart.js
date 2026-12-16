
"use strict";

const cart = [];

// Add product to cart
function addToCart(product) {
    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {
        existingProduct.qty++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }

    renderCart();
}

// Remove product from cart
function removeFromCart(id) {
    const index = cart.findIndex(item => item.id === id);

    if (index !== -1) {
        cart.splice(index, 1);
    }

    renderCart();
}

// Calculate cart total
function getCartTotal() {
    return cart.reduce(
        (total, item) => total + item.price * item.qty,
        0
    );
}

// Update cart display
function renderCart() {
    const countElement = document.getElementById("cart-count");
    const totalElement = document.getElementById("cart-total");

    const totalItems = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    if (countElement) {
        countElement.textContent = totalItems;
    }

    if (totalElement) {
        totalElement.textContent = getCartTotal().toLocaleString(
            "en-IN",
            {
                style: "currency",
                currency: "INR"
            }
        );
    }
}
