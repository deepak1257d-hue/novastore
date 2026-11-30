
const API_URL = "http://127.0.0.1:3001/api";

const grid = document.getElementById("product-grid");
const searchInput = document.getElementById("search");
const cartCount = document.getElementById("cart-count");

let products = [];
let cart = 0;

const icons = {
  Electronics: "🎧",
  Accessories: "🎒"
};

async function loadProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    const data = await response.json();
    products = data.products;

    renderProducts(products);
  } catch (error) {
    grid.textContent = "Unable to load products. Please try again.";
    console.error(error);
  }
}

function renderProducts(items) {
  grid.replaceChildren();

  if (items.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No products found.";
    grid.appendChild(message);
    return;
  }

  items.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("div");
    image.className = "product-image";
    image.textContent = icons[product.category] || "🛍️";

    const title = document.createElement("h3");
    title.textContent = product.name;

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = product.category;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `₹${product.price.toLocaleString("en-IN")}`;

    const button = document.createElement("button");
    button.className = "add-btn";
    button.textContent = "Add to Cart";

    button.addEventListener("click", () => {
      cart++;
      cartCount.textContent = cart;
      button.textContent = "Added!";
    });

    card.append(image, title, category, price, button);
    grid.appendChild(card);
  });
}

searchInput.addEventListener("input", event => {
  const query = event.target.value.toLowerCase();

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );

  renderProducts(filtered);
});

document.getElementById("login-form").addEventListener("submit", event => {
  event.preventDefault();

  document.getElementById("login-message").textContent =
    "Demo only: authentication has not been implemented.";
});

loadProducts();
