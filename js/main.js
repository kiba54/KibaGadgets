let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderProducts(sortBy = "latest") {
  let sorted = [...products];
  if (sortBy === "popular") {
    sorted = sorted.filter(p => p.popular);
  } else {
    sorted.sort((a, b) => b.added - a.added);
  }

  const productList = document.getElementById("productList");
  productList.innerHTML = "";

  sorted.forEach((p, i) => {
    productList.innerHTML += `
      <div class="col-md-3 mb-4">
        <div class="card product-card" onclick="openProductModal(${i})">
          <img src="${p.images[0]}" alt="${p.name}" class="card-img-top">
          <div class="product-overlay">
            <h5>${p.name}</h5>
            <p>${p.desc.slice(0,60)}...</p>
            <strong>$${p.price}</strong>
          </div>
        </div>
      </div>
    `;
  });
  updateCartCount();
}

function openProductModal(index) {
  const product = products[index];
  document.getElementById("productModalLabel").innerText = product.name;
  document.getElementById("productDesc").innerText = product.desc;
  document.getElementById("productPrice").innerText = "$" + product.price;

  let carousel = "";
  product.images.forEach((img, i) => {
    carousel += `
      <div class="carousel-item ${i === 0 ? "active" : ""}">
        <img src="${img}" class="d-block w-100" style="height:350px;object-fit:cover;">
      </div>
    `;
  });
  document.getElementById("carouselImages").innerHTML = carousel;

  document.getElementById("addToCartBtn").onclick = function() {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
    bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
  };

  new bootstrap.Modal(document.getElementById("productModal")).show();
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

document.getElementById("sortSelect").addEventListener("change", e => {
  renderProducts(e.target.value);
});

renderProducts();
