const API = "/api/products";
let cart = JSON.parse(localStorage.getItem("cart")) || [];

async function fetchProducts() {
  const res = await fetch(API);
  const products = await res.json();

  displayProducts(products);
}

function displayProducts(products) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
      <div class="card">
        <h3>${product.name}</h3>
        <p>₹${product.price}</p>
        <button onclick="addToCart('${product._id}', '${product.name}', ${product.price})">
          Add to Cart
        </button>
      </div>
    `;
  });
}

function addToCart(id, name, price) {
  cart.push({ id, name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

document.getElementById("search").addEventListener("input", async (e) => {
  const res = await fetch(API);
  const products = await res.json();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(e.target.value.toLowerCase())
  );

  displayProducts(filtered);
});

fetchProducts();