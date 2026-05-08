// Navbar component
function renderNavbar({ loggedIn = false, username = '', searchbar = true, relative = false } = {}) {
  const prefix = relative ? '../' : '';
  return `
<div class="ticker-bar">
  <div class="ticker-label"><span>●</span> MARKET PULSE</div>
  <div class="ticker-track" id="ticker">
    ${TICKER_ITEMS.concat(TICKER_ITEMS).map(t => `
    <div class="ticker-item">
      <i class="fa fa-bolt t-icon"></i>
      <span>${t.title}</span>
      <span class="t-price">${t.price}</span>
      <span class="t-updated">${t.updated}</span>
      <a href="#" class="t-view">VIEW</a>
    </div>`).join('')}
  </div>
</div>
<nav class="navbar">
  <a href="${prefix}index.html" class="nav-brand">
    <span class="brand-text">AHIA</span>
    <div class="brand-dot">ng</div>
  </a>
  <button class="nav-location-btn" id="locationBtn">
    <i class="fa fa-location-dot"></i> ${relative ? 'All East' : 'All East'} <i class="fa fa-chevron-down" style="font-size:10px;margin-left:2px"></i>
  </button>
  ${searchbar ? `
  <div class="nav-search-wrap">
    <input type="text" placeholder="Search anything..." id="navSearch">
    <button class="nav-search-btn" onclick="handleNavSearch()">Search</button>
  </div>` : ''}
  ${loggedIn ? `
  <div class="nav-actions">
    <button class="nav-icon-btn" onclick="window.location='${prefix}pages/notifications.html'">
      <i class="fa fa-bell"></i><span>Alerts</span>
      <span class="nav-badge">6</span>
    </button>
    <button class="nav-icon-btn" onclick="window.location='${prefix}pages/messages.html'">
      <i class="fa fa-comment-dots"></i><span>Messages</span>
    </button>
    <button class="nav-account-btn" onclick="window.location='${prefix}pages/dashboard.html'">
      <div class="av">${username.charAt(0).toUpperCase()}</div>
      <span>Account</span> <i class="fa fa-chevron-down" style="font-size:10px"></i>
    </button>
    <button class="nav-sell-btn" onclick="window.location='${prefix}pages/post-ad.html'">SELL</button>
  </div>` : `
  <div class="nav-actions nav-auth-links">
    <a href="${prefix}pages/login.html">Sign In</a>
    <span>|</span>
    <a href="${prefix}pages/register.html">Registration</a>
  </div>`}
  <button class="nav-hamburger" id="mobileMenuBtn"><i class="fa fa-bars"></i></button>
</nav>`;
}

// Mobile nav
function renderMobileNav({ active = 'home', relative = false } = {}) {
  const prefix = relative ? '../' : '';
  return `
<div class="mobile-bottom-nav">
  <div class="mobile-nav-items">
    <a href="${prefix}index.html" class="mobile-nav-item ${active==='home'?'active':''}">
      <i class="fa fa-house"></i><span>Home</span>
    </a>
    <a href="${prefix}pages/notifications.html" class="mobile-nav-item ${active==='alerts'?'active':''}">
      <i class="fa fa-bell"></i><span>Alerts</span>
    </a>
    <a href="${prefix}pages/post-ad.html" class="mobile-nav-post">
      <div class="post-circle"><i class="fa fa-plus"></i></div>
      <span>Sell</span>
    </a>
    <a href="${prefix}pages/messages.html" class="mobile-nav-item ${active==='chat'?'active':''}">
      <i class="fa fa-comment-dots"></i><span>Chat</span>
    </a>
    <a href="${prefix}pages/dashboard.html" class="mobile-nav-item ${active==='account'?'active':''}">
      <i class="fa fa-user"></i><span>Account</span>
    </a>
  </div>
</div>`;
}

// Footer
function renderFooter({ relative = false } = {}) {
  const prefix = relative ? '../' : '';
  return `
<footer class="footer">
  <div class="footer-grid">
    <div class="footer-brand">
      <div class="brand-text" style="font-family:var(--font-display);font-size:28px;font-weight:800">AHIA<span style="color:var(--accent);font-size:14px;margin-left:2px">ng</span></div>
      <p>Eastern Nigeria's #1 gadget marketplace. Buy and sell faster with trusted sellers near you in Abia, Anambra, Ebonyi, Enugu and Imo.</p>
      <div class="footer-social">
        <a href="#"><i class="fab fa-facebook-f"></i></a>
        <a href="#"><i class="fab fa-x-twitter"></i></a>
        <a href="#"><i class="fab fa-instagram"></i></a>
        <a href="#"><i class="fab fa-whatsapp"></i></a>
        <a href="#"><i class="fab fa-tiktok"></i></a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Marketplace</h4>
      <a href="${prefix}index.html">Home</a>
      <a href="${prefix}pages/search.html">Browse Listings</a>
      <a href="${prefix}pages/post-ad.html">Post Free Ad</a>
      <a href="${prefix}pages/login.html">Sign In</a>
      <a href="${prefix}pages/register.html">Register</a>
    </div>
    <div class="footer-col">
      <h4>Categories</h4>
      <a href="#">Mobile Phones</a>
      <a href="#">Laptops & Desktops</a>
      <a href="#">Smartwatches</a>
      <a href="#">Audio & Music</a>
      <a href="#">Cameras</a>
    </div>
    <div class="footer-col">
      <h4>Support</h4>
      <a href="#">Help Center</a>
      <a href="#">Safety Tips</a>
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
      <a href="#">Contact Us</a>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2025 AHIA.ng · Eastern Nigeria's Gadget Marketplace</span>
    <span>Made with ❤️ in Nigeria</span>
  </div>
</footer>`;
}

// Mobile menu drawer
function renderMobileDrawer({ relative = false } = {}) {
  const prefix = relative ? '../' : '';
  return `
<div id="mobileDrawer" style="position:fixed;inset:0;z-index:300;pointer-events:none">
  <div id="drawerOverlay" style="position:absolute;inset:0;background:rgba(0,0,0,0.5);opacity:0;transition:opacity 0.3s" onclick="closeMobileMenu()"></div>
  <div id="drawerPanel" style="position:absolute;left:0;top:0;bottom:0;width:280px;background:#fff;transform:translateX(-100%);transition:transform 0.3s cubic-bezier(0.4,0,0.2,1);padding:0;overflow-y:auto;box-shadow:4px 0 20px rgba(0,0,0,0.15)">
    <div style="background:var(--primary);padding:24px 20px;display:flex;align-items:center;justify-content:space-between">
      <div style="display:flex;align-items:center;gap:4px">
        <span style="font-family:var(--font-display);font-size:22px;font-weight:800;color:#fff">AHIA</span>
        <div style="width:22px;height:22px;background:var(--accent);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:800;color:#fff">ng</div>
      </div>
      <button onclick="closeMobileMenu()" style="background:rgba(255,255,255,0.15);border:none;color:#fff;width:32px;height:32px;border-radius:50%;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center"><i class="fa fa-xmark"></i></button>
    </div>
    <div style="padding:16px">
      <a href="${prefix}pages/post-ad.html" class="btn btn-primary btn-block" style="margin-bottom:16px;justify-content:center">+ Post Free Ad</a>
      ${CATEGORIES.map(c => `
      <a href="${prefix}pages/search.html?cat=${encodeURIComponent(c.name)}" style="display:flex;align-items:center;gap:12px;padding:12px 8px;border-bottom:1px solid var(--border-light);color:var(--text-primary)">
        <i class="fa ${c.icon}" style="width:20px;color:var(--primary)"></i>
        <span style="font-size:14px;font-weight:500">${c.name}</span>
        <span style="margin-left:auto;font-size:11px;color:var(--primary)">${c.count} ads</span>
      </a>`).join('')}
    </div>
  </div>
</div>`;
}

function openMobileMenu() {
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const panel = document.getElementById('drawerPanel');
  drawer.style.pointerEvents = 'all';
  overlay.style.opacity = '1';
  panel.style.transform = 'translateX(0)';
}
function closeMobileMenu() {
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  const panel = document.getElementById('drawerPanel');
  overlay.style.opacity = '0';
  panel.style.transform = 'translateX(-100%)';
  setTimeout(() => { drawer.style.pointerEvents = 'none'; }, 300);
}

function handleNavSearch() {
  const q = document.getElementById('navSearch')?.value;
  if (q) window.location = 'pages/search.html?q=' + encodeURIComponent(q);
}

// Init shared components
function initSharedComponents({ loggedIn = false, username = '', activeNav = 'home', relative = false } = {}) {
  const navEl = document.getElementById('nav-root');
  if (navEl) navEl.innerHTML = renderNavbar({ loggedIn, username, relative });
  const footerEl = document.getElementById('footer-root');
  if (footerEl) footerEl.innerHTML = renderFooter({ relative });
  const mobileNavEl = document.getElementById('mobile-nav-root');
  if (mobileNavEl) mobileNavEl.innerHTML = renderMobileNav({ active: activeNav, relative });
  const drawerEl = document.getElementById('drawer-root');
  if (drawerEl) drawerEl.innerHTML = renderMobileDrawer({ relative });
  document.getElementById('mobileMenuBtn')?.addEventListener('click', openMobileMenu);
  document.getElementById('navSearch')?.addEventListener('keydown', e => { if (e.key === 'Enter') handleNavSearch(); });
  // Global search shortcut hint
  const nsWrap = document.querySelector('.nav-search-wrap');
  if (nsWrap) {
    const hint = document.createElement('span');
    hint.style.cssText = 'position:absolute;right:90px;top:50%;transform:translateY(-50%);font-size:11px;color:var(--text-muted);pointer-events:none;font-family:monospace;background:var(--surface-alt);border:1px solid var(--border);padding:1px 6px;border-radius:4px;display:none';
    hint.textContent = '/';
    nsWrap.style.position = 'relative';
  }
}
