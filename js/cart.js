let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  let total = 0;
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">Remove</button>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalPrice").innerText = "Total: $" + total;
  updateCartCount();
}

function removeFromCart(index) {
  cart.splice(index, 1); // remove item
  localStorage.setItem("cart", JSON.stringify(cart)); // update storage
  renderCart(); // re-render list
}

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) return alert("Cart is empty!");

  let message = "Hello, I want to order:%0A";
  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} - $${item.price}%0A`;
  });
  let phoneNumber = "+14847484041"; 
  let url = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(url, "_blank");
});

renderCart();
