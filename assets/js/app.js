let cart = JSON.parse(localStorage.getItem('cart')) || [];

let currentCategory = 'All';
let currentSort = 'recommended';

// Category Filtering
function filterCategory(category) {
  currentCategory = category;
  applyFiltersAndSort();
}

function sortProducts(sortType) {
  currentSort = sortType;
  applyFiltersAndSort();
}

function applyFiltersAndSort() {
  let filtered = window.mockData.products;
  
  if (currentCategory !== 'All') {
    filtered = filtered.filter(p => p.category === currentCategory);
  }
  
  let sorted = [...filtered];
  
  if (currentSort === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'newest') {
    // Mock sort by ID desc for newest
    sorted.sort((a, b) => b.id - a.id);
  } else {
    // Recommended (sort by ID asc)
    sorted.sort((a, b) => a.id - b.id);
  }
  
  renderProducts(sorted, 'product-grid');
}

// Cart Management
function addToCart(productId, quantity = 1) {
  const product = window.mockData.products.find(p => p.id === productId);
  if (!product) return;
  
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity: quantity });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  if(document.getElementById('cart-items-container')) {
    renderCart(); // re-render if on cart page
  } else {
    alert(`${product.name} added to cart!`);
  }
}

function updateQuantity(productId, change) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += change;
    if (existing.quantity <= 0) {
      removeFromCart(productId);
    } else {
      localStorage.setItem('cart', JSON.stringify(cart));
      updateCartCount();
      renderCart();
    }
  }
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

function clearCart() {
  cart = [];
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (countEl) {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.textContent = totalCount;
  }
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-muted p-6">Your cart is empty.</p>';
    document.getElementById('cart-subtotal').textContent = '₹0.00';
    document.getElementById('cart-tax').textContent = '₹0.00';
    document.getElementById('cart-total').textContent = '₹0.00';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="card p-6 mb-4 flex justify-between items-center">
      <div class="flex items-center gap-4">
        <div class="flex items-center justify-center bg-gray-100 rounded h-20 w-24">
          <span style="font-size: 2.5rem;">${item.icon}</span>
        </div>
        <div>
          <h3 class="font-semibold text-lg">${item.name}</h3>
          <p class="text-muted text-sm">${item.category}</p>
        </div>
      </div>
      <div class="flex items-center gap-6">
        <div class="flex items-center gap-2">
          <button class="btn btn-outline btn-sm px-2 py-1" onclick="updateQuantity(${item.id}, -1)">-</button>
          <span class="font-semibold">${item.quantity}</span>
          <button class="btn btn-outline btn-sm px-2 py-1" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
        <span class="font-bold text-lg w-20 text-right">₹${(item.price * item.quantity).toFixed(2)}</span>
        <button class="text-danger hover:text-red-700" onclick="removeFromCart(${item.id})">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
        </button>
      </div>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const deliveryFee = 5.00;
  const total = subtotal + tax + deliveryFee;

  document.getElementById('cart-subtotal').textContent = '₹' + subtotal.toFixed(2);
  document.getElementById('cart-tax').textContent = '₹' + tax.toFixed(2);
  document.getElementById('cart-total').textContent = '₹' + total.toFixed(2);
}

// Storefront Products Rendering
function renderProducts(products, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = products.map(product => `
    <div class="card">
      <div class="product-img-wrapper" style="background: linear-gradient(135deg, var(--primary-light), #e0e7ff);">
        <span style="font-size: 5rem;">${product.icon}</span>
      </div>
      <div class="p-4">
        <span class="text-sm text-muted">${product.category}</span>
        <h3 class="font-semibold text-lg mt-2">${product.name}</h3>
        <div class="flex justify-between items-center mt-4">
          <span class="font-bold text-xl text-primary">₹${product.price.toFixed(2)}</span>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Checkout
function placeOrder() {
  clearCart();
  alert("Order Placed Successfully!");
  window.location.href = "customer-orders.html";
}

// Mobile Navigation
function toggleMobileMenu() {
  const menu = document.querySelector('.nav-links');
  const overlay = document.getElementById('mobile-overlay');
  if (menu) menu.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
}

function toggleSidebar() {
  const sidebar = document.querySelector('.admin-sidebar');
  const overlay = document.getElementById('mobile-overlay');
  if (sidebar) sidebar.classList.toggle('active');
  if (overlay) overlay.classList.toggle('active');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  
  if (document.getElementById('product-grid')) {
    applyFiltersAndSort();
  }
  
  if (document.getElementById('cart-items-container')) {
    renderCart();
  }
});
