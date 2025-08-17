import { addToCart, getCartQuantity } from './cart.js';

export const products = [
  {
    productId: 1,
    image : "/flipkart-images/cycle.webp",
    name: "Gear Cycles for men",
    price: "₹15,999",
    rating: 3.8
  },
  {
    productId: 2,
    image: "/flipkart-images/denim-shirt.webp",
    name: "Men's Denim cotton Shirt",
    price: "₹754",
    rating: 4.8
  },
  {
    productId: 3,
    image: "/flipkart-images/ear-phones.webp",
    name: "Boat Earphones Black",
    price: "₹1099",
    rating: 2.8
  },
  {
    productId: 4,
    image: "/flipkart-images/fastrack-watch.webp",
    name: "Men's Fast Rack watch premium quality",
    price: "₹1599",
    rating: 4.2,
  },
  {
    productId: 5,
    image: "/flipkart-images/fridge.webp",
    name: "Goderaj Refrigirator",
    price: "₹1599",
    rating: 5,
  },
  {
    productId: 6,
    image: "/flipkart-images/nothing-mobile.webp",
    name: "Nothing mobile with latest version",
    price: "₹39,999",
    rating: 3.9,
  },
  {
    productId: 7,
    image: "/flipkart-images/puma-black-shoes.webp",
    name: "Men's Puma Black Shoe",
    price: "₹1100",
    rating: 4.6,
  },
  {
    productId: 8,
    image: "/flipkart-images/remote-car.webp",
    name: "Remote control Car For Kids ",
    price: "₹799",
    rating: 4.9,
  },
  {
    productId: 9,
    image: "/flipkart-images/waching-machine.webp",
    name: "Top quality Washing Machine",
    price: "₹16,999",
    rating: 3.7,
  },
  {
    productId: 10,
    image: "/flipkart-images/socks.webp",
    name: "Mens Socks With size-M",
    price: "₹225",
    rating: 3.5,
  },
  {
    productId: 11,
    image: "/flipkart-images/hp-laptop.webp",
    name: "Hp 15s laptop i3 11th Gen",
    price: "₹3699",
    rating: 3.1,
  },
  {
    productId: 12,
    image: "/flipkart-images/mous.webp",
    name: "Elista ELS-501 PRO Wired Ambidextrous Optical Mouse",
    price: "₹351",
    rating: 3.7,
  },
  {
    productId: 13,
    image: "/flipkart-images/shoe-image.webp",
    name: "High-Top Sneakers for Men Sneakers For Men",
    price: "₹699",
    rating: 4.5,
  },
  {
    productId: 14,
    image: "/flipkart-images/pens.webp",
    name: "OXO Pen's A PAck of 100",
    price: "₹789",
    rating: 4.9,
  },
  {
    productId: 15,
    image: "/flipkart-images/resort-shirt.webp",
    name: "Men's Relaxe ware Resort Shirt",
    price: "₹899",
    rating: 3.1,
  },
  {
    productId: 16,
    image: "/flipkart-images/tab.webp",
    name: "OnePlus Pad Go 8 GB RAM 128 GB ROM 11.35 inch with Wi-Fi Only",
    price: "₹1699",
    rating: 2.9,
  },
  {
    productId: 17,
    image: "/flipkart-images/speaker.webp",
    name: "MZ M423SP (PORTABLE HOME TV) Dynamic Thunder Sound 2400...",
    price: "₹666",
    rating: 3.9,
  },
  {
    productId: 18,
    image: "/flipkart-images/trimmer.webp",
    name: "PHILIPS MG3724/30 Self sharpening Blades, Single Stroke..",
    price: "₹1299",
    rating: 4.9,
  },
  {
    productId: 19,
    image: "/flipkart-images/chess.webp",
    name: "Clapjoy Wooden Folding Chess Board Game – Strategy Game...",
    price: "₹798",
    rating: 4.0,
  },
  {
    productId: 20,
    image: "/flipkart-images/chair.webp",
    name: "IAFA Diego Mid Back Ergonomic Office Chair Heavy Duty Black Metal Base",
    price: "₹3,649",
    rating: 4.2,
  },
  {
    productId: 21,
    image: "/flipkart-images/ac.webp",
    name: "LG 2025 Mode AI Convertible 6-in-1 1.5 Ton 4",
    price: "₹4,699",
    rating: 4.5,
  },
  {
    productId: 22,
    image: "/flipkart-images/book.webp",
    name: "The Lion And The Mouse : Aesops Fables",
    price: "₹400",
    rating: 3.5,
  },
  {
    productId: 23,
    image: "/flipkart-images/helmet.webp",
    name: "YOURCITYSELLER super green rsmbo glass Motorbike Helmet",
    price: "₹699",
    rating: 2.9,
  },
  {
    productId: 24,
    image: "/flipkart-images/camera.webp",
    name: "AAlly WIFI ULTRA 4k Sports Powershoot S2 Shoot Series camera ",
    price: "₹1327",
    rating: 3.9,
  },{
    productId:25,
    image : "flipkart-images/ceiling-lamps.webp",
    name:"Kiyaan 3 Lights Round Cluster Black Hanging Pendant (Bulb Not Included) (Pack of 1) Chandelier Ceiling Lamp  (Gold)",
    price:"₹799",
    rating:4.5
  }
];

function generateProductsHTML() {
  let productsHTML = "";
  
  products.forEach((item) => {
    productsHTML += `
      <div class="section-4-item">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/200x200?text=No+Image'">
        <div class="section-4-item-head">${item.name}</div>
        <div class="section-4-item-price">${item.price}</div>
        <div class="rating-badge">
          ${item.rating}
          <div class="rating-star">★</div>
        </div>
        <div class="btn-group">
          <button class="js-add-to-cart" data-product-id="${item.productId}">Add to Cart</button>
          <button class="buy-now" data-product-id="${item.productId}">Buy Now</button>
        </div>
      </div>`;
  });
  
  return productsHTML;
}

function updateCartQuantity() {
  const cartQuantity = getCartQuantity();
  const cartQuantityElement = document.querySelector('.js-cart-quantity');
  if (cartQuantityElement) {
    cartQuantityElement.innerHTML = cartQuantity;
  }
}

function initializeProducts() {
  const productsGrid = document.querySelector('.js-products-grid');
  if (productsGrid) {
    productsGrid.innerHTML = generateProductsHTML();
    
    // Add event listeners for Add to Cart buttons
    document.querySelectorAll('.js-add-to-cart').forEach((button) => {
      button.addEventListener('click', () => {
        const productId = parseInt(button.dataset.productId);
        addToCart(productId);
        updateCartQuantity();
        
        // Visual feedback
        button.style.backgroundColor = '#28a745';
        button.innerHTML = 'Added!';
        setTimeout(() => {
          button.style.backgroundColor = '#ff9f00';
          button.innerHTML = 'Add to Cart';
        }, 1000);
      });
    });
    
    // Add event listeners for Buy Now buttons
    document.querySelectorAll('.buy-now').forEach((button) => {
      button.addEventListener('click', () => {
        const productId = parseInt(button.dataset.productId);
        addToCart(productId);
        updateCartQuantity();
        window.location.href = 'cart.html';
      });
    });
  }
  
  updateCartQuantity();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeProducts);