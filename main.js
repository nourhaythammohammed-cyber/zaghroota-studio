/* =========================================================
   Zaghroota Studio - Interactive Functionality & Validation
   Interactions included:
     1. Mobile Hamburger Navigation Toggle
     2. Dark / Light Theme Switcher (persisted in localStorage)
     3. Live Product Search & Category Filter (Products page)
     4. Shopping Cart / Quote Builder saved in localStorage
     5. Interactive FAQ Accordion (About / FAQ page)
     6. Real JavaScript Form Validation with per-field errors
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initThemeToggle();
  initCartSystem();
  initCatalogFilter();
  initAccordion();
  initOrderFormValidation();
});

/* 1. Mobile Navigation Menu */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* 2. Dark Mode Toggle with localStorage */
function initThemeToggle() {
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("zaghroota_theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  }
  if (!themeBtn) return;

  const updateLabel = () => {
    const isDark = document.body.classList.contains("dark-theme");
    themeBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  };
  updateLabel();

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    localStorage.setItem("zaghroota_theme", isDark ? "dark" : "light");
    updateLabel();
  });
}

/* 3. LocalStorage Cart / Custom Quote List */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("zaghroota_cart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("zaghroota_cart", JSON.stringify(cart));
  updateCartBadge();
  renderCartSummary();
}

function updateCartBadge() {
  const badges = document.querySelectorAll(".cart-badge");
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badges.forEach((badge) => {
    badge.textContent = totalQty;
  });
}

function initCartSystem() {
  updateCartBadge();
  renderCartSummary();

  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const cart = getCart();
      const existing = cart.find((item) => item.name === name);

      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }
      saveCart(cart);

      const originalText = btn.textContent;
      btn.textContent = "Added to Order!";
      setTimeout(() => {
        btn.textContent = originalText;
      }, 1000);
    });
  });

  const clearBtn = document.getElementById("clear-cart-btn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      saveCart([]);
    });
  }
}

function renderCartSummary() {
  const container = document.getElementById("cart-items-container");
  const totalEl = document.getElementById("cart-total-price");
  if (!container || !totalEl) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = "<p>Your custom order list is currently empty. Add designs from our Catalog page.</p>";
    totalEl.textContent = "0 EGP";
    return;
  }

  let total = 0;
  container.innerHTML = cart
    .map((item, idx) => {
      const subtotal = item.price * item.qty;
      total += subtotal;
      return `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size:0.88rem; color:var(--text-muted);">Pack of 25 pcs &times; ${item.qty}</div>
          </div>
          <div style="display:flex; align-items:center; gap:0.75rem;">
            <span class="price-tag">${subtotal} EGP</span>
            <button type="button" class="icon-btn remove-cart-item" data-index="${idx}" aria-label="Remove item">Remove</button>
          </div>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = `${total} EGP`;

  container.querySelectorAll(".remove-cart-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      const updated = getCart();
      updated.splice(idx, 1);
      saveCart(updated);
    });
  });
}

/* 4. Live Category Filter & Search */
function initCatalogFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("catalog-search");
  const cards = document.querySelectorAll(".product-card");
  if (cards.length === 0) return;

  let activeCategory = "all";

  function applyFilters() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    cards.forEach((card) => {
      const category = card.dataset.category;
      const text = card.textContent.toLowerCase();
      const matchesCat = activeCategory === "all" || category === activeCategory;
      const matchesSearch = text.includes(query);
      card.style.display = matchesCat && matchesSearch ? "flex" : "none";
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter;
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
}

/* 5. FAQ Accordion */
function initAccordion() {
  const headers = document.querySelectorAll(".accordion-header");
  headers.forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isOpen = item.classList.toggle("open");
      const symbol = header.querySelector(".acc-symbol");
      if (symbol) symbol.textContent = isOpen ? "−" : "+";
    });
  });
}

/* 6. Real JavaScript Form Validation */
function initOrderFormValidation() {
  const form = document.getElementById("custom-order-form");
  if (!form) return;

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const eventTypeInput = document.getElementById("event-type");
  const quantityInput = document.getElementById("quantity");
  const detailsInput = document.getElementById("design-details");
  const successBanner = document.getElementById("form-success");

  function setError(input, message) {
    const errorEl = document.getElementById(`${input.id}-error`);
    if (errorEl) errorEl.textContent = message;
    if (message) {
      input.classList.add("invalid");
    } else {
      input.classList.remove("invalid");
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
    successBanner.classList.remove("visible");

    // Full Name validation
    const nameVal = nameInput.value.trim();
    if (nameVal.length < 3) {
      setError(nameInput, "Please enter your full name (at least 3 characters).");
      isValid = false;
    } else {
      setError(nameInput, "");
    }

    // Email validation
    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      setError(emailInput, "Please enter a valid email address (e.g., nour@example.com).");
      isValid = false;
    } else {
      setError(emailInput, "");
    }

    // Egyptian Phone validation
    const phoneVal = phoneInput.value.trim();
    const phoneRegex = /^01[0125][0-9]{8}$/;
    if (!phoneRegex.test(phoneVal)) {
      setError(phoneInput, "Please enter a valid 11-digit Egyptian mobile number starting with 01.");
      isValid = false;
    } else {
      setError(phoneInput, "");
    }

    // Event Type validation
    if (!eventTypeInput.value) {
      setError(eventTypeInput, "Please select your celebration type.");
      isValid = false;
    } else {
      setError(eventTypeInput, "");
    }

    // Minimum Quantity validation
    const qtyVal = Number(quantityInput.value);
    if (!qtyVal || qtyVal < 20) {
      setError(quantityInput, "Minimum order quantity is 20 custom pieces.");
      isValid = false;
    } else {
      setError(quantityInput, "");
    }

    // Design Notes validation
    if (detailsInput.value.trim().length < 10) {
      setError(detailsInput, "Please include names, event date, or preferred colors (min 10 characters).");
      isValid = false;
    } else {
      setError(detailsInput, "");
    }

    if (isValid) {
      successBanner.textContent = `Thank you, ${nameVal}! Your Zaghroota custom order request for ${qtyVal} pieces has been received. We will contact you at ${emailVal} within 24 hours.`;
      successBanner.classList.add("visible");
      form.reset();
    }
  });
}
