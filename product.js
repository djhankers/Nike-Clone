// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get("id"));

// Check if products is loaded
if (typeof products === 'undefined') {
  document.getElementById("productContainer").innerHTML = "<p>Products not loaded.</p>";
} else {
  // Find product
  const product = products.find(p => p.id === productId);

  if (!product) {
    document.getElementById("productContainer").innerHTML = "<p>Product not found.</p>";
  } else {
    // Select container
    const container = document.getElementById("productContainer");

    // Render product
    container.innerHTML = `
      <!-- Image -->
      <div style="width: 100%;">
        <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 0.5rem;">
      </div>

      <!-- Details -->
      <div style="width: 100%; background-color: #f9f9f9; border: 1px solid #ddd; border-radius: 0.5rem; padding: 1rem;">
        <h2 style="font-size: 1.875rem; font-weight: bold;">${product.name}</h2>
        <p style="color: #666; margin-top: 0.5rem;">${product.description}</p>
        <p style="font-size: 1.5rem; font-weight: 600; margin-top: 1rem;">$${product.price}</p>

        <!-- Sizes -->
        <div style="margin-top: 1.5rem;">
          <p style="font-weight: 600; margin-bottom: 0.5rem;">Select Size</p>
          <div id="sizes" style="display: flex; gap: 0.5rem;"></div>
        </div>

        <button id="addToCart" style="margin-top: 1.5rem; background-color: black; color: white; padding: 0.75rem 1.5rem; border-radius: 0.25rem; width: 100%;">
          Add to Cart
        </button>
      </div>
    `;

    let selectedSize = null;
    const sizeContainer = document.getElementById("sizes");

    product.sizes.forEach(size => {
      const btn = document.createElement("button");
      btn.textContent = size;
      btn.style.cssText = "border: 1px solid #ccc; padding: 0.25rem 0.75rem; border-radius: 0.25rem;";

      btn.onclick = () => {
        selectedSize = size;

        document.querySelectorAll("#sizes button")
          .forEach(b => {
            b.style.backgroundColor = "";
            b.style.color = "";
          });

        btn.style.backgroundColor = "black";
        btn.style.color = "white";
      };

      sizeContainer.appendChild(btn);
    });

    document.getElementById("addToCart").onclick = () => {
      if (!selectedSize) {
        alert("Please select a size");
        return;
      }

      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      cart.push({
        productId: product.id,
        size: selectedSize,
        quantity: 1
      });

      localStorage.setItem("cart", JSON.stringify(cart));

      alert("Added to cart!");
    };
  }
}