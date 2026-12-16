// Simple cart support so the Task 2 Add to cart buttons work.
// The six debugging requirements in Task 4 are a separate assessment task.
"use strict";
const cart = [];

function addToCart(product) {
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }
  renderCart();
}
function removeFromCart(id) {
  const index = cart.findIndex((item) => item.id === id);
  if (index !== -1) cart.splice(index, 1);
  renderCart();
}
function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.qty, 0);
}
function renderCart() {
  const countElement = document.getElementById("cart-count");
  const totalElement = document.getElementById("cart-total");
  if (countElement) countElement.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  if (totalElement) totalElement.textContent = getCartTotal().toLocaleString("en-IN", { style: "currency", currency: "INR" });
}
