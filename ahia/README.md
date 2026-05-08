# AHIA.ng – Eastern Nigeria Gadget Marketplace

> A premium, production-ready frontend marketplace — built by a senior frontend engineer. AHIA is a full-feature rebrand and enhancement of the Olex.ng layout, exclusively for Eastern Nigeria.

---

## 🗂 Project Structure

```
ahia/
├── index.html                  ← Homepage
├── manifest.json               ← PWA manifest
├── css/
│   ├── variables.css           ← Design tokens (colors, spacing, radii, shadows)
│   └── styles.css              ← All component & page styles (~1,400 lines)
├── js/
│   ├── data.js                 ← Sample listings, categories, utilities (renderCard, showToast, etc.)
│   ├── locations.js            ← Eastern Nigeria cascading location data & helpers
│   ├── components.js           ← Shared navbar, footer, mobile nav renderers
│   └── app.js                  ← Global interactions, search overlay, animations
└── pages/
    ├── login.html              ← Sign In page
    ├── register.html           ← Registration with password strength meter
    ├── forgot-password.html    ← 3-step password reset (email/SMS, OTP, new password)
    ├── dashboard.html          ← User dashboard (overview, trust score, wallet, actions)
    ├── profile.html            ← Edit profile, verification status
    ├── settings.html           ← Notifications, privacy, security, danger zone
    ├── my-listings.html        ← Manage listings (stats, edit, boost, delete)
    ├── post-ad.html            ← Post new ad (multi-step, image upload, cascading location)
    ├── product.html            ← Product detail (gallery, seller info, contact, related)
    ├── search.html             ← Search results with sidebar filters & inline search
    ├── category.html           ← Category browse page
    ├── seller.html             ← Public seller profile with reviews & ratings
    ├── messages.html           ← Full chat UI (conversation list + chat window)
    ├── notifications.html      ← Notification center (tabs, dismiss, mark all read)
    └── wishlist.html           ← Saved items / favorites
```

---

## ✅ Features Built

### Homepage
- Ticker/market pulse bar with auto-scrolling listings
- Sticky green navbar with location selector, search bar, auth links
- Hero section with cascading location + search
- Sidebar with category list (all 8 categories)
- Feature banners (Repair / Sell / Buy)
- Featured listings grid (skeleton loaders → real cards)
- Discover tags cloud
- Recent listings
- Animated statistics (count-up on scroll)
- How It Works section
- Footer with social links
- Mobile bottom navigation bar

### Authentication
- **Login** – email/phone input, password toggle, social OAuth buttons
- **Register** – two-column form, password strength meter, Eastern Nigeria state only, T&C
- **Forgot Password** – 3-step flow: method select → 6-digit OTP entry (auto-focus, auto-advance) → new password with rules checklist → success

### Dashboard
- Account overview with welcome message
- Trust score donut chart
- Wallet balance (withdrawable/pending/held)
- Verification status badges (phone ✓, identity pending)
- Action center with priority items
- Quick actions grid (Post Listing, Withdraw, Refer, Boost)
- Stat cards (listings, views, messages)

### My Listings
- Stat row (total ads, views, messages, saves)
- Search + filter toolbar (status, sort)
- List rows with image, price, stats, action buttons (Edit, Boost, Delete)
- Confirm-delete modal with animated removal

### Post New Ad
- 4-step progress indicator
- Image upload zone (drag & drop, multi-file, previews, cover badge)
- Category → Sub-category dependent dropdown
- Rich text description with character count
- Price + negotiable + delivery toggles
- **Cascading location**: State → Town → LGA (Eastern Nigeria only)
- Contact preferences toggles
- Live card preview panel
- Success modal

### Product Detail
- Full-width gallery with prev/next arrows + thumbnail strip
- Click-to-lightbox image zoom
- Product category tag, title, price, negotiable badge
- Detail pills (condition, location, delivery, posted time)
- Seller card with name, verified badge, star rating, member since
- **Chat Seller** → goes to messages page
- **Call Seller** → modal with phone number + copy + tel: link
- **WhatsApp Seller** → pre-filled WhatsApp message
- **Save to Wishlist** → heart toggle with localStorage
- Safety tip card
- Description + Specifications table
- Location map placeholder
- Similar products section

### Chat / Messages
- Conversation list with avatars, online dots, unread badge, last message preview
- Active conversation header with seller name, product preview card, online status
- Message bubbles (buyer = green, seller = white) with timestamps
- Double-tick read receipts
- Animated typing indicator (3 bouncing dots)
- Smart auto-reply simulation (with 1.8s delay)
- Emoji / image / product attachment buttons
- Auto-growing textarea input
- Mobile: full-screen chat mode with back button

### Search & Filters
- Sidebar filters: Category (checkboxes), Condition, Price range, State, Seller options
- Active filter tags with individual remove
- Inline search refinement
- Sort dropdown (newest, price asc/desc, featured first)
- Grid / List view toggle
- Load more pagination
- Empty state with clear-filters CTA
- Mobile: slide-in filter drawer with overlay

### Notifications
- Tabs: All / Messages / Listings / Account
- Grouped by day (Today / Yesterday / Earlier)
- Color-coded icon types (green, blue, yellow, red, purple)
- Unread left-border highlight
- Dismiss animation (slide + collapse)
- Mark all read
- Unread count badge

### Wishlist
- Saved items grid (4 columns → 2 on mobile)
- Remove from wishlist with animated collapse
- Chat / View quick action buttons per card
- Empty state with browse CTA
- Persisted via localStorage

### Profile
- Cover photo + avatar with hover camera overlay
- Name, verified badge, trust score, newbie badge
- Bio, stat row (listings, views, messages, member since)
- Edit form: personal info, contact, location cascade, bio
- Verification status list (phone ✓, email ✓, ID pending, selfie todo)

### Settings
- Notification toggles (messages, listing activity, promos, SMS, email digest)
- Privacy controls (phone visibility, online status, search indexing, profile visibility)
- Security (change password, 2FA toggle, login activity, trusted devices)
- Appearance (language, currency)
- Danger zone (deactivate, delete account with "DELETE" confirmation)

### Seller Profile
- Cover + avatar + verified tag
- Bio, stat row (reviews, rating, listings, views, member since, location)
- Rating bars (5★ breakdown)
- Buyer reviews with avatars, stars, timestamps
- Active listings grid
- Send Message / Report buttons

---

## 📍 Location System

Only **Eastern Nigeria** states are available for posting ads:

| State | Example Towns |
|-------|--------------|
| **Abia** | Aba, Umuahia, Arochukwu |
| **Anambra** | Onitsha, Awka, Nnewi, Ozubulu |
| **Ebonyi** | Abakaliki, Afikpo, Onueke |
| **Enugu** | Enugu, Nsukka, Awgu, Udi |
| **Imo** | Owerri, Orlu, Okigwe, Oguta |

Selection is a smart 3-level cascade: **State → Town → Local Government Area**

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary | `#16a34a` (AHIA green) |
| Primary Dark | `#15803d` |
| Accent | `#f59e0b` (amber) |
| Font Display | Plus Jakarta Sans |
| Font Body | DM Sans |
| Border Radius | 6px → 24px scale |
| Shadows | 4-level: sm, md, lg, xl |

---

## 🚀 Running Locally

No build step needed. Just open in a browser:

```bash
# Option 1: Open directly
open index.html

# Option 2: Local dev server (recommended for full routing)
npx serve .
# or
python3 -m http.server 8080
```

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout |
|-----------|--------|
| `> 1024px` | Full 2-col with sidebar |
| `768–1024px` | Condensed sidebar |
| `< 768px` | Single column, mobile bottom nav |
| `< 480px` | 1-2 col cards, stacked forms |

---

## 🔑 Key Interactions

| Shortcut / Action | Result |
|------------------|--------|
| Press `/` anywhere | Opens global search overlay |
| Press `ESC` | Closes overlays |
| Click product card | Goes to product detail |
| Click heart icon | Saves to wishlist (localStorage) |
| Drag photos to upload zone | Adds to image previews |
| Type in chat + Enter | Sends message, triggers auto-reply |
| Scroll down 400px | Back-to-top button appears |

---

Built with ❤️ for Eastern Nigeria · **AHIA.ng** · 2025
