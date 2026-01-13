const grid = document.getElementById("productGrid");

// Check if products is loaded
if (typeof products === 'undefined') {
  grid.innerHTML = "<p>Products not loaded.</p>";
} else {
  products.forEach(product => {
    grid.innerHTML += `
      <a href="product.html?id=${product.id}" style="display: block; text-decoration: none; color: inherit;">
        <div style="background-color: #f9f9f9; border: 1px solid #ddd; border-radius: 0.5rem; padding: 1rem; margin: 0.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 250px; object-fit: contain; border-radius: 0.25rem;">
          
          <h3 style="font-weight: 600; margin-top: 0.75rem;">${product.name}</h3>
          <p style="color: #666;">$${product.price}</p>

          <div style="margin-top: 1rem; text-align: center; background-color: black; color: white; padding: 0.5rem; border-radius: 0.25rem;">View</div>
        </div>
      </a>
    `;
  });
}