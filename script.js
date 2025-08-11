const cart = document.getElementById("cart");
const totalPriceEl = document.getElementById("total-price");

// Update total price
function updateTotal() {
  let total = 0;
  const items = cart.querySelectorAll(".cart-item");
  items.forEach((item) => {
    const pricePerUnit = parseFloat(item.dataset.price);
    const quantity = parseInt(item.querySelector(".quantity").textContent);
    total += pricePerUnit * quantity;
  });
  totalPriceEl.textContent = total.toFixed(2);
}

// Handle quantity increase/decrease
cart.addEventListener("click", (e) => {
  if (e.target.classList.contains("qty-btn")) {
    const isPlus = e.target.classList.contains("plus");
    const item = e.target.closest(".cart-item");
    const quantityEl = item.querySelector(".quantity");
    let quantity = parseInt(quantityEl.textContent);

    if (isPlus) {
      quantity++;
    } else if (!isPlus && quantity > 1) {
      quantity--;
    }

    quantityEl.textContent = quantity;

    // Update item price display
    const pricePerUnit = parseFloat(item.dataset.price);
    const itemPriceEl = item.querySelector(".item-price");
    itemPriceEl.textContent = `$${(pricePerUnit * quantity).toFixed(2)}`;

    updateTotal();
  }

  // Handle delete button
  if (e.target.classList.contains("delete-btn")) {
    const item = e.target.closest(".cart-item");
    item.remove();
    updateTotal();
  }

  // Handle like button toggle
  if (e.target.classList.contains("like-btn")) {
    e.target.classList.toggle("liked");
  }
});

// Initialize total on page load
updateTotal();
