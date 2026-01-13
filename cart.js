let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("cartItems");

function renderCart() {
  container.innerHTML = "";
  let total = 0;

  if (cartItems.length === 0) {
    container.innerHTML = `<p style="color: #666;">Your cart is empty.</p>`;
  } else {
    cartItems.forEach((item, index) => {
      const product = products.find(p => p.id === item.productId);
      total += product.price * item.quantity;

      const itemDiv = document.createElement("div");
      itemDiv.style.cssText = "display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #ddd; padding: 1rem 0;";
      
      itemDiv.innerHTML = `
        <div>
          <h3 style="font-weight: 600;">${product.name}</h3>
          <p style="color: #666;">Size: ${item.size}</p>
        </div>
        <div style="display: flex; align-items: center; gap: 1rem;">
          <p style="font-weight: 600;">$${product.price}</p>
          <button class="remove-btn" data-index="${index}" style="background-color: #dc2626; color: white; padding: 0.5rem 1rem; border-radius: 0.25rem; border: none; cursor: pointer;">
            Remove
          </button>
        </div>
      `;

      container.appendChild(itemDiv);
    });

    const totalDiv = document.createElement("div");
    totalDiv.style.cssText = "text-align: right; margin-top: 1.5rem; font-weight: bold; font-size: 1.25rem;";
    totalDiv.textContent = `Total: $${total}`;
    container.appendChild(totalDiv);

    // Add event listeners to all remove buttons
    document.querySelectorAll(".remove-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.target.getAttribute("data-index"));
        removeItem(index);
      });
    });
  }
}

function removeItem(index) {
  cartItems.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cartItems));
  renderCart();
}

// Initial render
renderCart();