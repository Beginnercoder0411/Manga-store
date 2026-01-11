function getCart() {
    const cartData = localStorage.getItem('shoppingCart');
    return cartData ? JSON.parse(cartData) : [];
}

 function saveCart(cartItems){
  localStorage.setItem('shoppingCart', JSON.stringify(cartItems));
 }

function loadCart() {
  const storedCart = localStorage.getItem('shoppingCart');
  return storedCart ? JSON.parse(storedCart) : [];
}

// Function to add an item to the cart
function addItem(name, price) {
    let cart = getCart();
    // Add the new item to the array
    cart.push({ name: name, price: price });
    // Save the updated array to storage
    saveCart(cart);
    // Refresh the display
    displayCart();
}

// Function to display the cart items on the page
function displayCart() {
    const cartItemsEl = document.getElementById('cart-items');
    cartItemsEl.innerHTML = ''; // Clear current display

    const cart = getCart();
    cart.forEach(item => {
        const itemEl = document.createElement('p');
        itemEl.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        cartItemsEl.appendChild(itemEl);
    });
}
