import { cart, removeFromCart, getCartQuantity } from './cart.js';
import { products } from './script.js';

function updateCartQuantity() {
  const cartQuantity = getCartQuantity();
  const cartQuantityElement = document.querySelector('.js-cart-quantity');
  if (cartQuantityElement) {
    cartQuantityElement.innerHTML = cartQuantity;
  }
}

function renderCart() {
  const cartContainer = document.querySelector('.js-cart-items-cart');
  
  if (!cart || cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="cart-container">
        <div class="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart to see them here.</p>
          <a href="index.html">
            <button class="continue-shopping">Continue Shopping</button>
          </a>
        </div>
      </div>
    `;
    return;
  }

  let cartSummary = '';
  let totalPrice = 0;

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    const matchingProduct = products.find(product => product.productId === productId);

    if (matchingProduct) {
      const priceNumber = parseFloat(matchingProduct.price.replace('₹', '').replace(',', ''));
      const itemTotal = priceNumber * cartItem.quantity;
      totalPrice += itemTotal;

      cartSummary += `
        <div class="cart-item" data-product-id="${matchingProduct.productId}">
          <img src="${matchingProduct.image}" alt="${matchingProduct.name}" onerror="this.src='https://via.placeholder.com/120x120?text=No+Image'">
          
          <div class="cart-item-details">
            <h3>${matchingProduct.name}</h3>
            <p>Price: ${matchingProduct.price}</p>
            <p>Quantity: ${cartItem.quantity}</p>
            <p>Rating: ${matchingProduct.rating} ★</p>
            <p><strong>Total: ₹${itemTotal.toLocaleString()}</strong></p>
            <button class="btn-remove" data-product-id="${matchingProduct.productId}">Remove from Cart</button>
          </div>

          <div class="cart-item-actions">
            <p>Free delivery available</p>
          </div>
        </div>
      `;
    }
  });

  cartContainer.innerHTML = `
    <div class="cart-container">
      <h2 style="margin-bottom: 20px; color: #212121;">Shopping Cart</h2>
      ${cartSummary}
      <div style="border-top: 2px solid #e0e0e0; margin-top: 20px; padding-top: 20px;">
        <h3 style="text-align: right; color: #212121;">Grand Total: ₹${totalPrice.toLocaleString()}</h3>
        <div style="text-align: right; margin-top: 15px;">
          <button style="background-color: #fb641b; color: white; border: none; padding: 15px 30px; border-radius: 4px; font-weight: 600; font-size: 16px; cursor: pointer;" class="place-order-button">
            Proceed to Checkout
          </button>
         
        </div>
      </div>
    </div>
  `;

  attachDeleteEvents();
  document.querySelector('.place-order-button').addEventListener('click',()=>{
  window.location.href = "order-sucessful.html";
})

}

function attachDeleteEvents() {
  document.querySelectorAll('.btn-remove').forEach(button => {
    button.addEventListener('click', (e) => {
      const productIdToDelete = parseInt(e.target.getAttribute('data-product-id'));
      
      removeFromCart(productIdToDelete);
      updateCartQuantity();
      renderCart();
      
      // Show feedback
      //alert('Item removed from cart!');
    });
  });
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  updateCartQuantity();
});

