// Sample listings data
const LISTINGS = [
  {
    id: 1, title: "iPhone 16 Pro Max 256GB – Space Black",
    price: 1200000, negotiable: true,
    condition: "Used", category: "Mobile Phones", subcategory: "iPhones",
    location: "Enugu", state: "Enugu",
    img: "https://images.unsplash.com/photo-1678911820864-e5c67e784f78?w=600&q=80",
    imgs: [
      "https://images.unsplash.com/photo-1678911820864-e5c67e784f78?w=600&q=80",
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80"
    ],
    badges: ["verified","featured"], delivery: true, posted: "2 days ago",
    seller: { name: "Chukwuemeka T.", rating: 4.8, reviews: 34, since: "2023" },
    description: "Brand new iPhone 16 Pro Max 256GB in Space Black. Sealed in box with all accessories. Genuine Apple product, purchased from authorized dealer.",
    featured: true
  },
  {
    id: 2, title: "HT29 Sport Smartwatch – Waterproof & Long Battery",
    price: 38500, negotiable: true,
    condition: "Brand New", category: "Smartwatches", subcategory: "Smartwatches",
    location: "Onitsha", state: "Anambra",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80","https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80"],
    badges: ["verified","featured"], delivery: true, posted: "1 day ago",
    seller: { name: "Adaeze M.", rating: 4.9, reviews: 52, since: "2022" },
    description: "HT29 Sport Smartwatch with IP68 waterproof rating, 1000mAh battery, health monitoring, and sports tracking modes.",
    featured: true
  },
  {
    id: 3, title: "SENBONO V75 Android Wrist Smart Outdoor Watch",
    price: 61600, negotiable: true,
    condition: "Brand New", category: "Smartwatches", subcategory: "Smartwatches",
    location: "Onitsha", state: "Anambra",
    img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80"],
    badges: ["verified","featured","top"], delivery: true, posted: "3 days ago",
    seller: { name: "Ikenna P.", rating: 4.7, reviews: 21, since: "2024" },
    description: "Full Android smartwatch with SIM card slot, WiFi, GPS, camera and more.",
    featured: true
  },
  {
    id: 4, title: "Samsung Galaxy S24 Ultra – 512GB Titanium Gray",
    price: 850000, negotiable: false,
    condition: "Brand New", category: "Mobile Phones", subcategory: "Samsung",
    location: "Aba", state: "Abia",
    img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80"],
    badges: ["verified","top"], delivery: true, posted: "5 hours ago",
    seller: { name: "Nnamdi O.", rating: 4.6, reviews: 18, since: "2023" },
    description: "Samsung Galaxy S24 Ultra 512GB Titanium. S Pen included. Sealed box.",
    featured: false
  },
  {
    id: 5, title: "MacBook Pro 14\" M3 Pro – 18GB RAM 512GB SSD",
    price: 2200000, negotiable: true,
    condition: "Brand New", category: "Laptops & Desktops", subcategory: "MacBooks",
    location: "Enugu", state: "Enugu",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"],
    badges: ["verified","elite"], delivery: true, posted: "1 week ago",
    seller: { name: "Chioma B.", rating: 5.0, reviews: 67, since: "2021" },
    description: "MacBook Pro 14-inch M3 Pro chip. Space Black. Barely used, in perfect condition.",
    featured: true
  },
  {
    id: 6, title: "JBL Flip 6 Bluetooth Speaker – Black",
    price: 45000, negotiable: true,
    condition: "Brand New", category: "Audio & Music", subcategory: "Speakers",
    location: "Owerri", state: "Imo",
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80"],
    badges: ["featured"], delivery: true, posted: "4 days ago",
    seller: { name: "Eze C.", rating: 4.5, reviews: 14, since: "2024" },
    description: "JBL Flip 6 with 12-hour battery life and IP67 waterproof. Original JBL.",
    featured: false
  },
  {
    id: 7, title: "Lenovo ThinkPad X1 Carbon Gen 12 – i7 16GB",
    price: 1450000, negotiable: true,
    condition: "Used", category: "Laptops & Desktops", subcategory: "ThinkPad",
    location: "Abakaliki", state: "Ebonyi",
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=80"],
    badges: ["verified","top"], delivery: true, posted: "2 days ago",
    seller: { name: "Obiora K.", rating: 4.8, reviews: 29, since: "2022" },
    description: "Ultra-thin business laptop. Excellent condition, barely used. 16GB RAM, 512GB SSD.",
    featured: true
  },
  {
    id: 8, title: "AirPods Pro 2nd Gen with MagSafe Case",
    price: 95000, negotiable: false,
    condition: "Brand New", category: "Audio & Music", subcategory: "Earphones",
    location: "Nsukka", state: "Enugu",
    img: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80"],
    badges: ["verified","featured"], delivery: true, posted: "6 hours ago",
    seller: { name: "Amaka F.", rating: 4.9, reviews: 43, since: "2022" },
    description: "Apple AirPods Pro 2nd generation. Active noise cancellation. MagSafe charging case.",
    featured: false
  },
  {
    id: 9, title: "Ring Doorbell Pro 2 – Smart Video Doorbell",
    price: 67000, negotiable: true,
    condition: "Brand New", category: "Electronic Equipment", subcategory: "Smart Home",
    location: "Awka", state: "Anambra",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    imgs: ["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"],
    badges: ["verified"], delivery: true, posted: "3 days ago",
    seller: { name: "Ugochi N.", rating: 4.4, reviews: 11, since: "2023" },
    description: "Ring Video Doorbell Pro 2 with 3D motion detection and bird's eye view.",
    featured: false
  }
];

const CATEGORIES = [
  { name: "Mobile Phones", icon: "fa-mobile-screen", count: 90 },
  { name: "Laptops & Desktops", icon: "fa-laptop", count: 44 },
  { name: "Smartwatches & Wearables", icon: "fa-clock", count: 11 },
  { name: "Audio & Music", icon: "fa-headphones", count: 8 },
  { name: "Electronic Equipment", icon: "fa-bolt", count: 23 },
  { name: "Cameras & Photography", icon: "fa-camera", count: 15 },
  { name: "Gaming", icon: "fa-gamepad", count: 19 },
  { name: "Tablets & iPads", icon: "fa-tablet-screen-button", count: 31 }
];

const TICKER_ITEMS = [
  { title: "iPhone 16pro and 14pro max", price: "₦850,000.00", updated: "Updated May 5" },
  { title: "HT29 Sport Smartwatch – Waterproo...", price: "₦38,500.00", updated: "Updated May 5" },
  { title: "16-Inch LED Digital Wall Clock – Tim...", price: "₦36,700.00", updated: "Updated May 5" },
  { title: "2026 A9 Pro Smartwatch – IP67 Fitne...", price: "₦46,000.00", updated: "Updated May 5" },
  { title: "Macaron Color Touch Airpods", price: "₦14,500.00", updated: "Updated May 5" }
];

// Utility functions
function formatPrice(n) {
  return '₦' + n.toLocaleString('en-NG');
}

function badgeHTML(badge) {
  const map = {
    verified: `<span class="badge badge-verified"><i class="fa fa-circle-check"></i> VERIFIED ID</span>`,
    featured: `<span class="badge badge-featured"><i class="fa fa-star"></i> FEATURED</span>`,
    elite: `<span class="badge badge-elite"><i class="fa fa-trophy"></i> ELITE</span>`,
    top: `<span class="badge badge-top"><i class="fa fa-arrow-up"></i> TOP</span>`
  };
  return map[badge] || '';
}

function renderCard(listing) {
  return `
  <div class="listing-card fade-in" onclick="window.location='pages/product.html?id=${listing.id}'">
    <div class="listing-img-wrap">
      <img src="${listing.img}" alt="${listing.title}" loading="lazy">
      <div class="listing-badges">${listing.badges.map(badgeHTML).join('')}</div>
      <button class="fav-btn" onclick="event.stopPropagation(); toggleFav(this, ${listing.id})">
        <i class="${isFav(listing.id) ? 'fas' : 'far'} fa-heart"></i>
      </button>
    </div>
    <div class="listing-body">
      <div class="listing-title">${listing.title}</div>
      <div class="listing-price">${formatPrice(listing.price)}${listing.negotiable ? '<span class="negotiable">NEGOTIABLE</span>' : ''}</div>
      <div class="listing-meta">
        <span class="meta-tag"><strong>Condition:</strong> ${listing.condition}</span>
        <span class="meta-tag"><strong>Category:</strong> ${listing.subcategory}</span>
        ${listing.delivery ? '<span class="meta-tag">Delivery available</span>' : ''}
      </div>
      <div class="listing-footer">
        <div class="listing-location"><i class="fa fa-location-dot"></i> ${listing.location}, ${listing.state}</div>
        <span class="listing-condition ${listing.condition === 'Brand New' ? 'new' : 'used'}">${listing.condition}</span>
      </div>
    </div>
  </div>`;
}

function renderSkeletons(count = 6) {
  return Array(count).fill(0).map(() => `
  <div class="skeleton-card">
    <div class="skeleton skeleton-img"></div>
    <div class="skeleton skeleton-text med"></div>
    <div class="skeleton skeleton-price"></div>
    <div class="skeleton skeleton-text short"></div>
  </div>`).join('');
}

// Favorites
function getFavs() { try { return JSON.parse(localStorage.getItem('ahia_favs') || '[]'); } catch { return []; } }
function saveFavs(f) { localStorage.setItem('ahia_favs', JSON.stringify(f)); }
function isFav(id) { return getFavs().includes(id); }
function toggleFav(btn, id) {
  let favs = getFavs();
  if (favs.includes(id)) {
    favs = favs.filter(f => f !== id);
    btn.querySelector('i').className = 'far fa-heart';
    showToast('Removed from wishlist', 'info');
  } else {
    favs.push(id);
    btn.querySelector('i').className = 'fas fa-heart';
    showToast('Added to wishlist', 'success');
  }
  saveFavs(favs);
}

// Toast
function showToast(msg, type = 'success') {
  const container = document.getElementById('toast-container') || (() => {
    const c = document.createElement('div');
    c.id = 'toast-container';
    c.className = 'toast-container';
    document.body.appendChild(c);
    return c;
  })();
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<i class="fa ${type==='success'?'fa-check-circle':'fa-info-circle'}"></i> ${msg}`;
  container.appendChild(t);
  setTimeout(() => { t.style.animation = 'slideIn 0.3s ease reverse'; setTimeout(() => t.remove(), 300); }, 2800);
}

// Scroll animations
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-in');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// Count-up animation
function countUp(el, end, duration = 2000) {
  let start = 0;
  const step = (end / duration) * 16;
  const timer = setInterval(() => {
    start = Math.min(start + step, end);
    el.textContent = Math.floor(start).toLocaleString() + (el.dataset.suffix || '');
    if (start >= end) clearInterval(timer);
  }, 16);
}

function initCountUps() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        countUp(el, parseInt(el.dataset.target));
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-target]').forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initCountUps();
});
