// script.js - cart using localStorage (shared)
const CART_KEY = 'cooltech_cart_v1';

function getCart(){
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}
function updateCartBadge(){
  const cart = getCart();
  const count = cart.reduce((s,i)=> s + (i.qty||1),0);
  const el = document.querySelectorAll('.cart-badge');
  el.forEach(e=> e.textContent = count);
}

// Add item: {id,name,price,color,qty,img}
function addToCart(item){
  const cart = getCart();
  // merge same item (same id & color)
  const existing = cart.find(i => i.id===item.id && i.color===item.color);
  if(existing){ existing.qty += item.qty; }
  else { cart.push(item); }
  saveCart(cart);
}

// Remove by index
function removeFromCart(index){
  const cart = getCart();
  cart.splice(index,1);
  saveCart(cart);
}

// update quantity for index
function updateQty(index, qty){
  const cart = getCart();
  cart[index].qty = qty;
  saveCart(cart);
}

// Checkout (simple)
function checkout(){
  // simulate purchase
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
  alert('✅ Purchase successful! Thank you for shopping with CoolTech Shop.');
  window.location = 'index.html';
}

// initialize badge when page loads
document.addEventListener('DOMContentLoaded', updateCartBadge);
