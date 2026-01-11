const cartIcon = document.querySelector("#cart-icon");
  const cart = document.querySelector("#cart");
  const cartClose = document.querySelector("#close-cart");
  const body = document.body;
  const addCartButtons = document.querySelectorAll(".add-cart");
  const cartContent = document.querySelector(".listCart");
  const totalElement = document.querySelector(".cart-total-price");




var removeItems = document.getElementsByClassName('btn-danger');
for (var i = 0; i < removeItems.length; i++ ){
    var button = removeItems[i]
    button.addEventListener('click', function(event){
      var buttonClicked = event.target 
      buttonClicked.parentElement.parentElement.remove()
      updateCartTotal();
     
    })
}



document.addEventListener('input', function (event) {
  if (event.target.classList.contains('cart-quantity-input')) {
    const input = event.target;
    const value = parseInt(input.value);

    // Prevent negative or invalid values
    if (isNaN(value) || value <= 0) {
      input.value = 1;
    }

    updateCartTotal();
  }
});


// Show cart
cartIcon.addEventListener("click", () => {
  cart.classList.add("active");
    body.classList.add("cart-open");
});

// Hide cart
cartClose.addEventListener("click", () => {
  cart.classList.remove("active");
    body.classList.remove("cart-open");
});


// --- Add to Cart Button Functionality ---
  addCartButtons.forEach(button => {
    button.addEventListener("click", event => {
      const productBox = event.target.closest(".shopping-items");
      addToCart(productBox);
      updateCartTotal();
    });
  });

  // --- Add Item to Cart ---
  function addToCart(productBox) {
    const productImgSrc = productBox.querySelector(".shopping-item-image").src;
    const productTitle = productBox.querySelector(".shopping-item-description").textContent;
    const productPrice = productBox.querySelector(".shopping-item-price").textContent;

    // Check if item already exists in the cart
    const cartItems = cartContent.querySelectorAll(".item-name");
    for (let i = 0; i < cartItems.length; i++) {
      if (cartItems[i].textContent === productTitle) {
        const quantityInput = cartItems[i].closest(".cart-item").querySelector(".cart-quantity-input");
        quantityInput.value = parseInt(quantityInput.value) + 1;
        updateCartTotal();
        return;
      }
    }


    

    const cartBox = document.createElement("div");
    cartBox.classList.add("cart-item");
    cartBox.innerHTML = `
      <img class="shopping-item-image" src="${productImgSrc}" alt="${productTitle}" />
      <div class="name">
        <p class="item-name">${productTitle}</p>
      </div>
      <div class="total">
        <span class="item-price">${productPrice}</span>
      </div>
      <div class="quantity">
        <input class="cart-quantity-input" type="number" value="1" min="1" />
        <button class="btn-danger">Remove</button>
      </div>
    `;

    cartContent.appendChild(cartBox);

    // Add remove + quantity listeners
    cartBox.querySelector(".btn-danger").addEventListener("click", event => {
      event.target.closest(".cart-item").remove();
      updateCartTotal();
    });

    cartBox.querySelector(".cart-quantity-input").addEventListener("input", event => {
      const value = parseInt(event.target.value);
      if (isNaN(value) || value <= 0) event.target.value = 1;
      updateCartTotal();
    });
  }





  
  // --- Add Item to Cart ---
  function addToCart2(productBoxMembership) {
    const membershipImgSrc = productBoxMembership.querySelector(".membership-image").src;
    const membershipTitle = productBoxMembership.querySelector(".membership-heading").textContent;
    const membershipPrice = productBoxMembership.querySelector(".add-cart-membership").textContent;

    // Check if item already exists in the cart
    const cartItems = cartContent.querySelectorAll(".item-name");
    for (let i = 0; i < cartItems.length; i++) {
      if (cartItems[i].textContent === membershipTitle) {
        const quantityInput = cartItems[i].closest(".cart-item").querySelector(".cart-quantity-input");
        quantityInput.value = parseInt(quantityInput.value) + 1;
        updateCartTotal();
        return;
      }
    }


    

    const cartBox = document.createElement("div");
    cartBox.classList.add("cart-item");
    cartBox.innerHTML = `
      <img class="shopping-item-image" src="${membershipImgSrc}" />
      <div class="name">
        <p class="item-name">${membershipTitle}</p>
      </div>
      <div class="total">
        <span class="item-price">${membershipPrice}</span>
      </div>
      <div class="quantity">
        <input class="cart-quantity-input" type="number" value="1" min="1" />
        <button class="btn-danger">Remove</button>
      </div>
    `;

    cartContent.appendChild(cartBox);

    // Add remove + quantity listeners
    cartBox.querySelector(".btn-danger").addEventListener("click", event => {
      event.target.closest(".cart-item").remove();
      updateCartTotal();
    });

    cartBox.querySelector(".cart-quantity-input").addEventListener("input", event => {
      const value = parseInt(event.target.value);
      if (isNaN(value) || value <= 0) event.target.value = 1;
      updateCartTotal();
    });
  }




  // --- Update Cart Total ---
  function updateCartTotal() {
    const cartItems = document.querySelectorAll(".cart-item");
    let total = 0;

    cartItems.forEach(item => {
      const priceElement = item.querySelector(".item-price");
      const quantityElement = item.querySelector(".cart-quantity-input");
      const price = parseFloat(priceElement.textContent.replace("$", ""));
      const quantity = parseInt(quantityElement.value);
      total += price * quantity;
    });

    totalElement.textContent = `$${total.toFixed(2)}`;
  }




