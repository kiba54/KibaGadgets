let products = JSON.parse(localStorage.getItem("products")) || [];

// Render product list in admin
function renderAdminProducts() {
  const list = document.getElementById("adminProductList");
  list.innerHTML = "";
  products.forEach((p, i) => {
    list.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div class="d-flex align-items-center">
          <img src="${p.images[0]}" alt="${p.name}" style="width:50px;height:50px;object-fit:cover;margin-right:10px;">
          <div>
            <strong>${p.name}</strong> - $${p.price}<br>
            <small>${p.desc.slice(0,40)}...</small>
          </div>
        </div>
        <div>
          <button class="btn btn-sm btn-warning me-2" onclick="togglePopular(${i})">
            ${p.popular ? "Unmark Popular" : "Mark Popular"}
          </button>
          <button class="btn btn-sm btn-danger" onclick="deleteProduct(${i})">Delete</button>
        </div>
      </li>
    `;
  });
  localStorage.setItem("products", JSON.stringify(products));
}

// Handle add product form
document.getElementById("productForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const price = parseFloat(document.getElementById("price").value);
  const desc = document.getElementById("description").value;
  const files = document.getElementById("images").files;

  let images = [];
  let filesProcessed = 0;

  if (files.length > 0) {
    for (let file of files) {
      let reader = new FileReader();
      reader.onload = function(event) {
        images.push(event.target.result);
        filesProcessed++;
        if (filesProcessed === files.length) {
          saveProduct(name, price, desc, images);
        }
      };
      reader.readAsDataURL(file);
    }
  } else {
    // fallback default image
    saveProduct(name, price, desc, ["assets/images/default.jpg"]);
  }
});

// Save new product
function saveProduct(name, price, desc, images) {
  products.push({ name, price, desc, images, popular: false, added: Date.now() });
  renderAdminProducts();
  document.getElementById("productForm").reset();
}

// Toggle product popularity
function togglePopular(index) {
  products[index].popular = !products[index].popular;
  renderAdminProducts();
}

// Delete product
function deleteProduct(index) {
  if (confirm("Are you sure you want to delete this product?")) {
    products.splice(index, 1);
    renderAdminProducts();
  }
}

renderAdminProducts();
