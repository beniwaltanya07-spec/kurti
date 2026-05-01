// ===== PRODUCT DATA =====
const products = {
    lipsticks: [
        { id: 'L1', name: 'Velvet Rouge', category: 'Lipstick', desc: 'Deep red matte finish – bold & long-lasting', price: 599, original: 899, emoji: '💄', color: '#c01678' },
        { id: 'L2', name: 'Coral Bliss', category: 'Lipstick', desc: 'Vibrant coral with a satin glow finish', price: 549, original: 799, emoji: '💄', color: '#ff6b6b' },
        { id: 'L3', name: 'Nude Perfection', category: 'Lipstick', desc: 'Your-lips-but-better, ultra-moisturising nude', price: 499, original: 749, emoji: '💄', color: '#d4956a' },
        { id: 'L4', name: 'Berry Rush', category: 'Lipstick', desc: 'Bold berry plum with a metallic sheen', price: 649, original: 999, emoji: '💄', color: '#7b2d6e' },
        { id: 'L5', name: 'Rose Petal', category: 'Lipstick', desc: 'Soft rose pink – perfect for everyday glam', price: 479, original: 699, emoji: '💄', color: '#f48fb1' },
        { id: 'L6', name: 'Mauve Magic', category: 'Lipstick', desc: 'Dusty mauve with a creamy matte finish', price: 529, original: 799, emoji: '💄', color: '#a5678e' },
        { id: 'L7', name: 'Cherry Bomb', category: 'Lipstick', desc: 'Bright cherry red – make every moment count', price: 579, original: 849, emoji: '💄', color: '#c62828' },
        { id: 'L8', name: 'Peach Dream', category: 'Lipstick', desc: 'Light peach shimmer – effortless & fresh', price: 459, original: 679, emoji: '💄', color: '#ffb74d' },
    ],
    makeup: [
        { id: 'M1', name: 'Glow Foundation', category: 'Foundation', desc: 'Full coverage, skin-like finish for all tones', price: 1199, original: 1699, emoji: '🧴', color: '#f5cba7' },
        { id: 'M2', name: 'Sunset Eyeshadow', category: 'Eye Shadow', desc: '12 warm earth & shimmer shades in one palette', price: 999, original: 1499, emoji: '🎨', color: '#d4956a' },
        { id: 'M3', name: 'Rosy Blush', category: 'Blush', desc: 'Buildable rose blush for a natural flush', price: 699, original: 999, emoji: '🌸', color: '#f8bbd0' },
        { id: 'M4', name: 'Volume Mascara', category: 'Mascara', desc: '24-hour volumising & lengthening mascara', price: 549, original: 799, emoji: '👁️', color: '#263238' },
        { id: 'M5', name: 'Liquid Liner', category: 'Eyeliner', desc: 'Precision jet-black liquid eyeliner', price: 399, original: 599, emoji: '✏️', color: '#1a1a1a' },
        { id: 'M6', name: 'Luminous Highlighter', category: 'Highlighter', desc: 'Champagne gold highlight for a blinding glow', price: 849, original: 1199, emoji: '✨', color: '#ffd700' },
        { id: 'M7', name: 'Setting Powder', category: 'Powder', desc: 'Translucent finishing powder for all-day wear', price: 749, original: 1099, emoji: '💫', color: '#fce4ec' },
        { id: 'M8', name: 'Brow Pencil', category: 'Eyebrow', desc: 'Define & fill brows for a polished look', price: 349, original: 499, emoji: '🖊️', color: '#5d4037' },
    ],
    soaps: [
        { id: 'S1', name: 'Lavender Dreams', category: 'Soap', desc: 'Calming lavender & oat – perfect for sensitive skin', price: 299, original: 449, emoji: '🪻', color: '#9575cd' },
        { id: 'S2', name: 'Rose Glow Bar', category: 'Soap', desc: 'Rose & vitamin E for soft, radiant skin', price: 279, original: 399, emoji: '🌹', color: '#e91e8c' },
        { id: 'S3', name: 'Charcoal Detox', category: 'Soap', desc: 'Activated charcoal deep cleanse & detox bar', price: 319, original: 479, emoji: '🖤', color: '#37474f' },
        { id: 'S4', name: 'Honey Oat Bliss', category: 'Soap', desc: 'Raw honey & oat for nourishing daily cleanse', price: 259, original: 379, emoji: '🍯', color: '#f9a825' },
        { id: 'S5', name: 'Citrus Splash', category: 'Soap', desc: 'Energising citrus & lemongrass morning soap', price: 269, original: 389, emoji: '🍋', color: '#f9a825' },
        { id: 'S6', name: 'Coconut Milk', category: 'Soap', desc: 'Rich coconut milk soap for ultra-hydrated skin', price: 299, original: 429, emoji: '🥥', color: '#fff8e1' },
        { id: 'S7', name: 'Aloe Vera Cool', category: 'Soap', desc: 'Soothing aloe vera & cucumber for summer', price: 249, original: 369, emoji: '🌿', color: '#43a047' },
        { id: 'S8', name: 'Turmeric Glow', category: 'Soap', desc: 'Brightening turmeric & sandalwood herbal soap', price: 289, original: 419, emoji: '🌻', color: '#f57c00' },
    ],
    shampoos: [
        { id: 'H1', name: 'Argan Oil Repair', category: 'Shampoo', desc: 'Intense repair with Moroccan argan oil', price: 799, original: 1199, emoji: '🧴', color: '#f9a825' },
        { id: 'H2', name: 'Keratin Smooth', category: 'Shampoo', desc: 'Anti-frizz keratin formula for silky hair', price: 849, original: 1299, emoji: '🧴', color: '#ce93d8' },
        { id: 'H3', name: 'Volume Boost', category: 'Shampoo', desc: 'Lightweight volumising formula for fine hair', price: 699, original: 999, emoji: '🧴', color: '#81d4fa' },
        { id: 'H4', name: 'Scalp Refresh', category: 'Shampoo', desc: 'Tea tree & mint for a healthy, clean scalp', price: 749, original: 1099, emoji: '🌿', color: '#4caf50' },
        { id: 'H5', name: 'Colour Protect', category: 'Conditioner', desc: 'Shields colour-treated hair from fading', price: 879, original: 1299, emoji: '🧴', color: '#f48fb1' },
        { id: 'H6', name: 'Deep Moisture', category: 'Conditioner', desc: 'Intense hydration masque for dry, brittle hair', price: 949, original: 1399, emoji: '💧', color: '#4fc3f7' },
        { id: 'H7', name: 'Onion Black Seed', category: 'Shampoo', desc: 'Prevents hair fall with black seed & onion', price: 649, original: 949, emoji: '🧅', color: '#8d6e63' },
        { id: 'H8', name: 'Biotin Growth', category: 'Shampoo', desc: 'Stimulates hair growth with biotin complex', price: 999, original: 1499, emoji: '🌱', color: '#66bb6a' },
    ]
};

// ===== CART STATE =====
let cart = [];

// ===== RENDER PRODUCTS =====
function renderProducts(category, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = products[category].map(p => `
    <div class="product-card" id="product-${p.id}">
      <div class="product-img" style="background:linear-gradient(135deg,${p.color}22,${p.color}44);display:flex;align-items:center;justify-content:center;font-size:5rem;">${p.emoji}</div>
      <div class="product-body">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <div class="product-price">₹${p.price}<del>₹${p.original}</del></div>
          <button class="add-to-cart" onclick="addToCart('${p.id}','${category}')">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');
}

function addToCart(id, category) {
    const product = products[category].find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast(`✓ ${product.name} added to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
}

function updateCartUI() {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartCount').textContent = total;
    document.getElementById('cartCountBadge').textContent = total;

    const itemsEl = document.getElementById('cartItems');
    const emptyEl = document.getElementById('cartEmpty');
    const footerEl = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    if (cart.length === 0) {
        emptyEl.style.display = 'block';
        footerEl.style.display = 'none';
        itemsEl.innerHTML = '';
        itemsEl.appendChild(emptyEl);
        return;
    }

    emptyEl.style.display = 'none';
    footerEl.style.display = 'block';
    const sum = cart.reduce((s, i) => s + i.price * i.qty, 0);
    totalEl.textContent = '₹' + sum.toLocaleString('en-IN');

    itemsEl.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="product-img cart-item-img" style="background:linear-gradient(135deg,${i.color}33,${i.color}55);display:flex;align-items:center;justify-content:center;font-size:1.8rem;">${i.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${i.name} × ${i.qty}</div>
        <div class="cart-item-price">₹${(i.price * i.qty).toLocaleString('en-IN')}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart('${i.id}')">✕</button>
    </div>
  `).join('');
}

function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('active');
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('active');
}

function checkout() {
    showToast('🎉 Order placed successfully! Thank you for shopping with GlowLux!');
    cart = [];
    updateCartUI();
    closeCart();
}

// ===== TOAST =====
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3000);
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    nav.classList.toggle('scrolled', window.scrollY > 60);

    // Active nav link
    const sections = ['home', 'lipsticks', 'makeup', 'soaps', 'shampoos', 'about', 'contact'];
    let current = '';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) current = id;
    });
    document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// ===== HAMBURGER =====
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
});

// ===== CART BUTTON =====
document.getElementById('cartBtn').addEventListener('click', openCart);

// ===== FORMS =====
function handleFormSubmit(e) {
    e.preventDefault();
    const s = document.getElementById('formSuccess');
    s.style.display = 'block';
    e.target.reset();
    setTimeout(() => { s.style.display = 'none'; }, 5000);
}

function subscribeNewsletter(e) {
    e.preventDefault();
    const s = document.getElementById('newsletterSuccess');
    s.style.display = 'block';
    e.target.reset();
    setTimeout(() => { s.style.display = 'none'; }, 5000);
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .category-card, .testimonial-card, .feature-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ===== INIT =====
renderProducts('lipsticks', 'lipstickGrid');
renderProducts('makeup', 'makeupGrid');
renderProducts('soaps', 'soapGrid');
renderProducts('shampoos', 'shampooGrid');
