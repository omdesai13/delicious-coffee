// =========================================
// JavaScript; Delicious Coffee - Touchstone 4 (app.js)
// =========================================

// 1. Data Structures (2 structures: array of objects + rules object)
const menuItems = [
  {
    id: "house-drip",
    name: "House Drip Coffee",
    category: "Hot Drinks",
    description: "Smooth medium roast brewed fresh every morning.",
    price: "$3.50"
  },
  {
    id: "vanilla-latte",
    name: "Vanilla Bean Latte",
    category: "Hot Drinks",
    description: "Espresso with steamed milk and real vanilla.",
    price: "$5.25"
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    category: "Iced",
    description: "Slow-steeped for 18 hours for a crisp finish.",
    price: "$4.75"
  },
  {
    id: "iced-caramel",
    name: "Iced Caramel Macchiato",
    category: "Iced",
    description: "Chilled espresso layered with milk and caramel.",
    price: "$5.50"
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    category: "Pastries",
    description: "Flaky pastry baked fresh every morning.",
    price: "$3.75"
  },
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    category: "Pastries",
    description: "Twice-baked croissant filled with almond cream.",
    price: "$4.25"
  },
  {
    id: "signature-beans",
    name: "House Blend Whole Beans (12 oz)",
    category: "Beans",
    description: "Take our signature roast home for drip, pour-over, or French press.",
    price: "$15.00"
  }
];

const validationRules = {
  "customer-name": {
    test: (value) => value.trim().length >= 2,
    message: "Please enter your full name (at least 2 characters)."
  },
  "customer-email": {
    test: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    message: "Please enter a valid email address (e.g., name@domain.com)."
  },
  "message": {
    test: (value) => value.trim().length >= 15,
    message: "Please enter at least 15 characters describing your inquiry."
  }
};

// LocalStorage Keys
const STORAGE_KEYS = {
  filter: "dc_active_filter",
  favorites: "dc_favorites",
  lastName: "dc_last_name"
};

let activeFilter = "All";
let favorites = [];

// 2. Storage Functions
function loadSavedState() {
  const savedFilter = localStorage.getItem(STORAGE_KEYS.filter);
  if (savedFilter) {
    activeFilter = savedFilter;
  }

  try {
    const savedFavorites = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites));
    favorites = Array.isArray(savedFavorites) ? savedFavorites : [];
  } catch (err) {
    favorites = [];
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEYS.filter, activeFilter);
  localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
}

// 3. Menu Filter & Favorites Functions (products.html)
function filterByCategory(category) {
  activeFilter = category;
  saveState();
  updateFilterButtons();
  renderMenuItems();
}

function updateFilterButtons() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    const isActive = btn.dataset.category === activeFilter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function toggleFavorite(itemName) {
  if (favorites.includes(itemName)) {
    favorites = favorites.filter((name) => name !== itemName);
  } else {
    favorites.push(itemName);
  }
  saveState();
  renderMenuItems();
  updateFavoritesSummary();
}

function updateFavoritesSummary() {
  const countBadge = document.getElementById("favorites-count");
  const summaryText = document.getElementById("favorites-summary");

  if (countBadge) {
    countBadge.textContent = `Favorites Saved: ${favorites.length}`;
  }
  if (summaryText) {
    summaryText.textContent =
      favorites.length > 0
        ? `Your Saved Favorites: ${favorites.join(", ")}`
        : "Your Saved Favorites: None yet. Click Save on any item above.";
  }
}

function renderMenuItems() {
  const container = document.getElementById("menu-list");
  if (!container) return;

  const filtered =
    activeFilter === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeFilter);

  container.innerHTML = "";

  filtered.forEach((item) => {
    const isFav = favorites.includes(item.name);

    const card = document.createElement("div");
    card.className = "menu-item-card";
    card.style.cssText =
      "display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px;margin-bottom:10px;background:#FFF8F0;border:1px solid #E6D5C8;border-radius:8px;flex-wrap:wrap;";

    const info = document.createElement("div");
    info.innerHTML = `
      <strong style="color:#6B3E26;display:block;">${item.name}</strong>
      <span style="font-size:0.95rem;color:#2F2A26;">${item.description}</span>
    `;

    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;align-items:center;gap:12px;";

    const price = document.createElement("span");
    price.textContent = item.price;
    price.style.cssText = "font-weight:700;color:#2F2A26;";

    const favBtn = document.createElement("button");
    favBtn.type = "button";
    favBtn.textContent = isFav ? "★ Favorited" : "☆ Save";
    favBtn.style.cssText = `padding:8px 14px;border:none;border-radius:6px;cursor:pointer;font-weight:600;color:#FFF8F0;background:${
      isFav ? "#D88C5A" : "#6B3E26"
    };`;
    favBtn.addEventListener("click", () => toggleFavorite(item.name));

    actions.appendChild(price);
    actions.appendChild(favBtn);
    card.appendChild(info);
    card.appendChild(actions);
    container.appendChild(card);
  });
}

// 4. Form Validation Functions (contact.html)
function showFieldError(field, message) {
  let errorEl = document.getElementById(`${field.id}-error`);
  if (!errorEl) {
    errorEl = document.createElement("p");
    errorEl.id = `${field.id}-error`;
    errorEl.className = "field-error";
    errorEl.style.cssText =
      "color:#B71C1C;font-size:0.875rem;font-weight:600;margin:4px 0 0 0;";
    field.insertAdjacentElement("afterend", errorEl);
  }
  errorEl.textContent = message;
  field.style.borderColor = "#C62828";
  field.setAttribute("aria-invalid", "true");
}

function clearFieldError(field) {
  const errorEl = document.getElementById(`${field.id}-error`);
  if (errorEl) errorEl.textContent = "";
  field.style.borderColor = "";
  field.removeAttribute("aria-invalid");
}

function validateContactForm(event) {
  const form = event.target;
  let isValid = true;
  let firstInvalidField = null;

  Object.entries(validationRules).forEach(([fieldId, rule]) => {
    const field = document.getElementById(fieldId);
    if (!field) return;

    if (!rule.test(field.value)) {
      isValid = false;
      showFieldError(field, rule.message);
      if (!firstInvalidField) firstInvalidField = field;
    } else {
      clearFieldError(field);
    }
  });

  const banner = document.getElementById("form-status");
  if (!isValid) {
    event.preventDefault();
    if (banner) {
      banner.textContent = "Please fix the highlighted fields below before submitting your inquiry.";
      banner.style.cssText =
        "display:block;padding:10px 12px;margin-bottom:14px;border-radius:6px;background:#FDECEA;border:1px solid #C62828;color:#B71C1C;font-weight:600;";
    }
    if (firstInvalidField) firstInvalidField.focus();
    return;
  }

  // Save valid contact name to localStorage
  const nameField = document.getElementById("customer-name");
  if (nameField) {
    localStorage.setItem(STORAGE_KEYS.lastName, nameField.value.trim());
  }

  event.preventDefault(); // Remove this line if connecting to a live backend
  if (banner) {
    banner.textContent = "Thank you! Your inquiry has been received.";
    banner.style.cssText =
      "display:block;padding:10px 12px;margin-bottom:14px;border-radius:6px;background:#EDF7ED;border:1px solid #2E7D32;color:#1B5E20;font-weight:600;";
  }
  form.reset();
}

// 5. Initialize on Page Load
document.addEventListener("DOMContentLoaded", () => {
  loadSavedState();

  // Initialize products.html interactive menu
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => filterByCategory(btn.dataset.category));
    });
    updateFilterButtons();
    renderMenuItems();
    updateFavoritesSummary();
  }

  // Initialize contact.html form validation & name pre-fill
  const contactForm = document.querySelector("form");
  if (contactForm && document.getElementById("customer-email")) {
    contactForm.setAttribute("novalidate", "novalidate");
    contactForm.addEventListener("submit", validateContactForm);

    const savedName = localStorage.getItem(STORAGE_KEYS.lastName);
    const nameField = document.getElementById("customer-name");
    if (savedName && nameField && !nameField.value) {
      nameField.value = savedName;
    }
  }
});
