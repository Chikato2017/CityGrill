(() => {
  "use strict";

  // =========================================================================
  // 1. Restaurant Schedule & Authentic Menu Data
  // =========================================================================
  const WEEKLY_HOURS = {
    0: { name: "Sunday", open: 13, close: 22, label: "1:00 PM – 10:00 PM" },
    1: { name: "Monday", open: 13, close: 23, label: "1:00 PM – 11:00 PM" },
    2: { name: "Tuesday", open: 12, close: 23, label: "12:00 PM – 11:00 PM" },
    3: { name: "Wednesday", open: 12, close: 23, label: "12:00 PM – 11:00 PM" },
    4: { name: "Thursday", open: 12, close: 23, label: "12:00 PM – 11:00 PM" },
    5: { name: "Friday", open: 12, close: 23, label: "12:00 PM – 11:00 PM" },
    6: { name: "Saturday", open: 12, close: 23, label: "12:00 PM – 11:00 PM" },
  };

  const MENU_ITEMS = [
    {
      id: "royal-mixed-grill",
      name: "Royal Mixed Grill Board",
      category: "grills",
      categoryLabel: "Signature Grills",
      tag: "Serves 2–3 · Charcoal Pit",
      price: 38000,
      image: "images/unnamed__7__b8809106.webp",
      alt: "Long wooden board with kofta kebabs, grilled chicken skewers, steak, roasted vegetables, and sizzler skillet",
      description:
        "Charcoal-seared kofta kebabs, marinated shish tawook skewers, tender beef cuts, grilled vegetables, garlic dip, and sizzling skillet sides.",
    },
    {
      id: "city-feast-platter",
      name: "City Grills Feast Platter",
      category: "grills",
      categoryLabel: "Signature Grills",
      tag: "All-You-Can-Eat Favorite",
      price: 34500,
      image: "images/unnamed__9__7790150e.webp",
      alt: "Mixed grill platter with toasted flatbread, crispy fries, grilled peppers, and dipping sauces",
      description:
        "Flame-grilled meats layered over spiced flatbread with crisp golden fries, roasted bell peppers, cabbage slaw, and trio house dips.",
    },
    {
      id: "flatbread-wings",
      name: "Charcoal Wings & Spiced Flatbread",
      category: "grills",
      categoryLabel: "Signature Grills",
      tag: "Flame-Kissed · Spicy Optional",
      price: 14500,
      image: "images/unnamed__1__41e10672.webp",
      alt: "Flame-grilled chicken wings on spiced flatbread with roasted sweet corn, bell peppers, and scotch bonnet",
      description:
        "Smoky marinated chicken wings served on harissa-brushed flatbread with charred sweet corn, bell peppers, and house pepper sauce.",
    },
    {
      id: "skillet-fried-rice",
      name: "Chef's Cast-Iron Fried Rice",
      category: "mains",
      categoryLabel: "Mains & Rice",
      tag: "Skillet Special",
      price: 16800,
      image: "images/unnamed__4__a585f122.webp",
      alt: "Overhead view of cast-iron skillet fried rice topped with crispy chicken bites and cherry tomatoes",
      description:
        "Aromatic basmati fried rice served sizzling in cast iron with crispy glazed chicken bites, sweet peppers, savory mushroom gravy, and garlic sauce.",
    },
    {
      id: "garden-jollof-pasta",
      name: "Wuse Garden Spiced Pasta",
      category: "mains",
      categoryLabel: "Mains & Rice",
      tag: "Outdoor Dining Classic",
      price: 15200,
      image: "images/unnamed__10__6bd97d15.webp",
      alt: "Spiced tomato spaghetti garnished with fresh cucumber and red onion beside garden salad bowls",
      description:
        "Rich smoky tomato-pepper spaghetti tossed with tender grilled strips, paired with crisp cucumber-tomato garden salad and toasted garlic bread.",
    },
    {
      id: "chicken-stirfry-noodles",
      name: "Wok-Seared Chicken Noodles",
      category: "mains",
      categoryLabel: "Mains & Rice",
      tag: "Chef's Wok",
      price: 14800,
      image: "images/unnamed__8__abe9fbdc.webp",
      alt: "Stir-fry noodles with shredded carrots, yellow and green bell peppers, and seared chicken",
      description:
        "Wok-tossed noodles with seared chicken strips, julienned carrots, sweet yellow and green bell peppers, onions, and fragrant herb oil.",
    },
    {
      id: "tuna-salad-rolls",
      name: "Tuna Salad & Crispy Spring Rolls",
      category: "salads",
      categoryLabel: "Salads",
      tag: "Menu Signature",
      price: 12700,
      image: "images/unnamed__3__7b989c10.webp",
      alt: "Tuna salad bowl over crisp lettuce alongside four golden crispy spring rolls",
      description:
        "Flaked tuna dressed lightly over crisp greens, cucumber, and tomatoes with fresh lime, paired with golden vegetable spring rolls.",
    },
    {
      id: "caesar-salad",
      name: "Classic Chicken Caesar Salad",
      category: "salads",
      categoryLabel: "Salads",
      tag: "Crisp Greens · Parmesan",
      price: 15000,
      image: "images/unnamed__4__a585f122.webp",
      alt: "",
      description:
        "Crisp romaine lettuce and crunchy toast croutons topped with char-grilled chicken strips, shaved Parmesan cheese, and house Caesar dressing.",
    },
    {
      id: "fattoush-salad",
      name: "Levantine Fattoush Salad",
      category: "salads",
      categoryLabel: "Salads",
      tag: "Fresh & Light",
      price: 10000,
      image: "images/unnamed__6__75c537fc.webp",
      alt: "",
      description:
        "Garden cabbage, radish, mint, spring onion, lettuce, cucumber, and ripe tomatoes tossed in tangy sumac dressing with toasted pita crisps.",
    },
    {
      id: "chicken-cream-soup",
      name: "Chicken Cream Soup & Warm Pita",
      category: "soups",
      categoryLabel: "Soups & Breads",
      tag: "Served with 3 Dips",
      price: 8800,
      image: "images/unnamed__2__085abb54.webp",
      alt: "Velvety chicken cream soup in a black bowl beside a wicker basket of puffed warm pita bread and dips",
      description:
        "Velvety simmered chicken cream soup served piping hot with crisp breadstick, a basket of freshly baked puffy pita, and trio dipping sauces.",
    },
    {
      id: "shrimp-soup",
      name: "Spiced Gulf Shrimp Soup",
      category: "soups",
      categoryLabel: "Soups & Breads",
      tag: "Herb Broth",
      price: 10000,
      image: "images/unnamed__9__7790150e.webp",
      alt: "",
      description:
        "Plump Gulf shrimps simmered gently with fresh parsley, butter, and warm aromatic spices, accompanied by oven-warm pita bread.",
    },
    {
      id: "pita-mezze-basket",
      name: "Fresh Pita Basket & Fries Table Set",
      category: "drinks",
      categoryLabel: "Drinks & Sides",
      tag: "For Sharing",
      price: 6500,
      image: "images/unnamed__5__bf57e892.webp",
      alt: "Wicker baskets of freshly baked pita bread with seasoned fries, pickles, and garlic mayo",
      description:
        "Oven-puffed pita bread baskets served warm with seasoned French fries, crisp pickles, pickled onions, and creamy garlic toum.",
    },
    {
      id: "watermelon-cooler",
      name: "Fresh Pressed Watermelon & Citrus Cooler",
      category: "drinks",
      categoryLabel: "Drinks & Sides",
      tag: "Chilled House Bar",
      price: 5500,
      image: "images/unnamed__8__abe9fbdc.webp",
      alt: "Tall glass mug filled with chilled fresh-pressed watermelon juice",
      description:
        "100% cold-pressed Nigerian watermelon blended with a hint of lime and mint, served chilled in our signature glass mug.",
    },
  ];

  const INITIAL_REVIEWS = [
    {
      id: "rev-1",
      name: "Tunde Adeyemi",
      category: "Grills & Platters",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "The Royal Mixed Grill Board is easily one of the best platters in Wuse. The kofta kebabs come out smoky and tender, and the fresh pita stays warm throughout dinner.",
    },
    {
      id: "rev-2",
      name: "Amina Danjuma",
      category: "Outdoor Seating",
      rating: 5,
      date: "3 weeks ago",
      comment:
        "Sitting under the thatched pavilion at Central Park in the evening is so relaxing. We ordered the chicken cream soup, tuna salad, and watermelon juice — attentive staff and generous portions.",
    },
    {
      id: "rev-3",
      name: "Chuka Nwosu",
      category: "Private Dining",
      rating: 5,
      date: "1 month ago",
      comment:
        "Hosted a birthday dinner for 14 people in the private dining room. Calling ahead on 0813 946 8118 made pre-ordering the all-you-can-eat platters effortless.",
    },
    {
      id: "rev-4",
      name: "Hauwa Ibrahim",
      category: "Grills & Platters",
      rating: 4,
      date: "1 month ago",
      comment:
        "Great Friday night atmosphere. The cast-iron fried rice and grilled chicken wings on flatbread hit the spot, and the pepper sauce has real Abuja heat.",
    },
    {
      id: "rev-5",
      name: "Damilola Sanni",
      category: "Outdoor Seating",
      rating: 5,
      date: "2 months ago",
      comment:
        "Clean open-air setting with lush greenery right in the middle of Wuse. Ideal for Sunday afternoon lunch with family.",
    },
    {
      id: "rev-6",
      name: "Ibrahim Musa",
      category: "Private Dining",
      rating: 5,
      date: "2 months ago",
      comment:
        "We held a small team dinner here after work. The service was prompt, the Fattoush salad was crisp, and every skewer came straight off the charcoal grill.",
    },
  ];

  const STORAGE_KEYS = {
    TRAY: "city_grills_tray_v1",
    RESERVATIONS: "city_grills_reservations_v1",
    REVIEWS: "city_grills_reviews_v1",
  };

  // =========================================================================
  // 2. State Helpers
  // =========================================================================
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function formatNaira(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let activeCategory = "all";
  let searchQuery = "";
  let activeReviewFilter = "all";
  let selectedStarRating = 5;
  let tray = loadJSON(STORAGE_KEYS.TRAY, {});
  let reservations = loadJSON(STORAGE_KEYS.RESERVATIONS, []);
  let reviews = loadJSON(STORAGE_KEYS.REVIEWS, INITIAL_REVIEWS);

  // =========================================================================
  // 3. Mobile Hamburger Menu
  // =========================================================================
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mobileNav = document.getElementById("mobile-nav");

  function setMobileNavOpen(isOpen) {
    if (!hamburgerBtn || !mobileNav) return;
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    hamburgerBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileNav.hidden = !isOpen;
  }

  if (hamburgerBtn && mobileNav) {
    hamburgerBtn.addEventListener("click", () => {
      const isExpanded = hamburgerBtn.getAttribute("aria-expanded") === "true";
      setMobileNavOpen(!isExpanded);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileNavOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && hamburgerBtn.getAttribute("aria-expanded") === "true") {
        setMobileNavOpen(false);
        hamburgerBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && !mobileNav.hidden) {
        setMobileNavOpen(false);
      }
    });
  }

  // =========================================================================
  // 4. Dynamic Daily Hours & Open/Closed Status
  // =========================================================================
  function updateHoursDisplay() {
    const now = new Date();
    const dayIndex = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const todaySchedule = WEEKLY_HOURS[dayIndex];

    const heroHoursEl = document.getElementById("hero-hours-value");
    if (heroHoursEl && todaySchedule) {
      heroHoursEl.textContent = `${todaySchedule.name}: ${todaySchedule.label}`;
    }

    const statusEl = document.getElementById("hours-status-text");
    if (statusEl && todaySchedule) {
      const isOpen = hour >= todaySchedule.open && hour < todaySchedule.close;
      statusEl.textContent = isOpen
        ? `Open now · Today's service runs ${todaySchedule.label}`
        : `Currently closed · Today's hours are ${todaySchedule.label}`;
      statusEl.classList.toggle("is-closed", !isOpen);
    }

    document.querySelectorAll(".hours-row").forEach((row) => {
      const rowDay = Number(row.getAttribute("data-day"));
      const dayNameEl = row.querySelector(".day-name");
      if (rowDay === dayIndex) {
        row.classList.add("is-today");
        if (dayNameEl && !dayNameEl.textContent.includes("(Today)")) {
          dayNameEl.textContent = `${WEEKLY_HOURS[rowDay].name} (Today)`;
        }
      }
    });
  }

  // =========================================================================
  // 5. Interactive Menu & Pre-Order Tray
  // =========================================================================
  const menuGrid = document.getElementById("menu-grid");
  const menuEmpty = document.getElementById("menu-empty");
  const menuSearchInput = document.getElementById("menu-search");
  const menuTabs = document.getElementById("menu-tabs");
  const resetMenuBtn = document.getElementById("reset-menu-btn");

  const trayCountEl = document.getElementById("tray-count");
  const trayDrawer = document.getElementById("tray-drawer");
  const trayToggleBtn = document.getElementById("tray-toggle-btn");
  const trayCloseBtn = document.getElementById("tray-close-btn");
  const trayBackdrop = document.getElementById("tray-backdrop");
  const trayItemsEl = document.getElementById("tray-items");
  const traySubtotalEl = document.getElementById("tray-subtotal");
  const trayTaxEl = document.getElementById("tray-tax");
  const trayTotalEl = document.getElementById("tray-total");
  const trayFooterEl = document.getElementById("tray-footer");
  const attachTrayBtn = document.getElementById("attach-tray-btn");
  const clearTrayBtn = document.getElementById("clear-tray-btn");

  function renderMenu() {
    if (!menuGrid) return;
    const term = searchQuery.trim().toLowerCase();

    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.description.toLowerCase().includes(term) ||
        item.categoryLabel.toLowerCase().includes(term);
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      menuGrid.innerHTML = "";
      if (menuEmpty) menuEmpty.hidden = false;
      return;
    }

    if (menuEmpty) menuEmpty.hidden = true;

    menuGrid.innerHTML = filtered
      .map((item) => {
        const qty = tray[item.id] || 0;
        const mediaHtml = item.image
          ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" class="dish-img" loading="lazy" />`
          : `<div class="dish-typographic-cover">
               <span class="dish-cover-cat">${escapeHTML(item.categoryLabel)}</span>
               <span class="dish-cover-title">${escapeHTML(item.name)}</span>
             </div>`;

        return `
          <article class="dish-card">
            <div class="dish-media">${mediaHtml}</div>
            <div class="dish-body">
              <p class="dish-meta">${escapeHTML(item.categoryLabel)} <span aria-hidden="true">&middot;</span> ${escapeHTML(item.tag)}</p>
              <div class="dish-header">
                <h3 class="dish-title">${escapeHTML(item.name)}</h3>
                <span class="dish-price tabular-nums">${formatNaira(item.price)}</span>
              </div>
              <p class="dish-desc">${escapeHTML(item.description)}</p>
              <div class="dish-footer">
                <button
                  type="button"
                  class="dish-add-btn ${qty > 0 ? "is-added" : ""}"
                  data-add-dish="${escapeHTML(item.id)}"
                >
                  ${qty > 0 ? `In Table List (${qty}) · Add +1` : "Add to Table List"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderTray() {
    const entries = Object.entries(tray).filter(([, qty]) => qty > 0);
    const totalCount = entries.reduce((sum, [, qty]) => sum + qty, 0);

    if (trayCountEl) {
      trayCountEl.textContent = String(totalCount);
    }

    // Update attached dishes summary near reservation form
    const attachedPreview = document.getElementById("attached-dishes-preview");
    const attachedSummary = document.getElementById("attached-dishes-summary");
    if (attachedPreview && attachedSummary) {
      if (entries.length > 0) {
        const names = entries
          .map(([id, qty]) => {
            const dish = MENU_ITEMS.find((m) => m.id === id);
            return dish ? `${qty}× ${dish.name}` : null;
          })
          .filter(Boolean);
        attachedSummary.textContent = names.join(", ");
        attachedPreview.hidden = false;
      } else {
        attachedPreview.hidden = true;
      }
    }

    if (!trayItemsEl || !trayFooterEl) return;

    if (entries.length === 0) {
      trayItemsEl.innerHTML =
        '<p class="tray-empty">Your table pre-order list is empty. Add any dish from the menu to estimate your group bill or attach it to a reservation.</p>';
      trayFooterEl.hidden = true;
      return;
    }

    trayFooterEl.hidden = false;
    let subtotal = 0;

    trayItemsEl.innerHTML = entries
      .map(([id, qty]) => {
        const dish = MENU_ITEMS.find((m) => m.id === id);
        if (!dish) return "";
        subtotal += dish.price * qty;
        return `
          <div class="tray-item">
            <div>
              <div class="tray-item-name">${escapeHTML(dish.name)}</div>
              <div class="tray-item-price tabular-nums">${formatNaira(dish.price)} each</div>
            </div>
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-qty-change="-1" data-dish-id="${escapeHTML(id)}" aria-label="Decrease quantity of ${escapeHTML(dish.name)}">&minus;</button>
              <span class="tabular-nums">${qty}</span>
              <button type="button" class="qty-btn" data-qty-change="1" data-dish-id="${escapeHTML(id)}" aria-label="Increase quantity of ${escapeHTML(dish.name)}">+</button>
            </div>
          </div>
        `;
      })
      .join("");

    // Menu states: exclusive of VAT 7.5% & Entertainment Tax 5%
    const taxAmount = Math.round(subtotal * 0.125);
    const total = subtotal + taxAmount;

    if (traySubtotalEl) traySubtotalEl.textContent = formatNaira(subtotal);
    if (trayTaxEl) trayTaxEl.textContent = formatNaira(taxAmount);
    if (trayTotalEl) trayTotalEl.textContent = formatNaira(total);
  }

  function openTrayDrawer() {
    if (!trayDrawer || !trayToggleBtn) return;
    trayDrawer.hidden = false;
    trayToggleBtn.setAttribute("aria-expanded", "true");
    trayCloseBtn?.focus();
  }

  function closeTrayDrawer() {
    if (!trayDrawer || !trayToggleBtn) return;
    trayDrawer.hidden = true;
    trayToggleBtn.setAttribute("aria-expanded", "false");
  }

  if (menuTabs) {
    menuTabs.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-category]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-category") || "all";
      menuTabs.querySelectorAll(".filter-tab").forEach((tab) => {
        const active = tab === btn;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      renderMenu();
    });
  }

  if (menuSearchInput) {
    menuSearchInput.addEventListener("input", (event) => {
      searchQuery = event.target.value;
      renderMenu();
    });
  }

  if (resetMenuBtn) {
    resetMenuBtn.addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      if (menuSearchInput) menuSearchInput.value = "";
      menuTabs?.querySelectorAll(".filter-tab").forEach((tab) => {
        const isAll = tab.getAttribute("data-category") === "all";
        tab.classList.toggle("is-active", isAll);
        tab.setAttribute("aria-selected", String(isAll));
      });
      renderMenu();
    });
  }

  if (menuGrid) {
    menuGrid.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-add-dish]");
      if (!btn) return;
      const dishId = btn.getAttribute("data-add-dish");
      if (!dishId) return;
      tray[dishId] = (tray[dishId] || 0) + 1;
      saveJSON(STORAGE_KEYS.TRAY, tray);
      renderMenu();
      renderTray();
    });
  }

  if (trayItemsEl) {
    trayItemsEl.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-qty-change]");
      if (!btn) return;
      const dishId = btn.getAttribute("data-dish-id");
      const delta = Number(btn.getAttribute("data-qty-change"));
      if (!dishId || Number.isNaN(delta)) return;
      const next = (tray[dishId] || 0) + delta;
      if (next <= 0) {
        delete tray[dishId];
      } else {
        tray[dishId] = next;
      }
      saveJSON(STORAGE_KEYS.TRAY, tray);
      renderMenu();
      renderTray();
    });
  }

  trayToggleBtn?.addEventListener("click", openTrayDrawer);
  trayCloseBtn?.addEventListener("click", closeTrayDrawer);
  trayBackdrop?.addEventListener("click", closeTrayDrawer);

  clearTrayBtn?.addEventListener("click", () => {
    tray = {};
    saveJSON(STORAGE_KEYS.TRAY, tray);
    renderMenu();
    renderTray();
  });

  attachTrayBtn?.addEventListener("click", () => {
    closeTrayDrawer();
    const resSection = document.getElementById("reservations");
    resSection?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("res-name")?.focus();
  });

  // =========================================================================
  // 6. Dining Space Quick-Select & Photo Lightbox
  // =========================================================================
  document.querySelectorAll("[data-seating-pref]").forEach((link) => {
    link.addEventListener("click", () => {
      const pref = link.getAttribute("data-seating-pref");
      const seatingSelect = document.getElementById("res-seating");
      if (seatingSelect && pref) {
        seatingSelect.value = pref;
      }
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
  }

  document.querySelectorAll("[data-lightbox-src]").forEach((thumb) => {
    thumb.addEventListener("click", () => {
      const src = thumb.getAttribute("data-lightbox-src");
      const caption = thumb.getAttribute("data-lightbox-caption") || "";
      if (!lightbox || !lightboxImg || !src) return;
      lightboxImg.src = src;
      lightboxImg.alt = caption;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      lightbox.hidden = false;
      lightboxClose?.focus();
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxBackdrop?.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (trayDrawer && !trayDrawer.hidden) closeTrayDrawer();
      if (lightbox && !lightbox.hidden) closeLightbox();
    }
  });

  // =========================================================================
  // 7. Table Reservation System
  // =========================================================================
  const resForm = document.getElementById("reservation-form");
  const resDateInput = document.getElementById("res-date");
  const resTimeSelect = document.getElementById("res-time");
  const confPanel = document.getElementById("booking-confirmation");
  const confCodeEl = document.getElementById("conf-code");
  const confDetailsEl = document.getElementById("conf-details");
  const newBookingBtn = document.getElementById("new-booking-btn");
  const savedBookingsWrap = document.getElementById("saved-bookings-wrap");
  const savedBookingsList = document.getElementById("saved-bookings-list");

  function toISODate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function formatTimeLabel(hour24, minute) {
    const period = hour24 >= 12 ? "PM" : "AM";
    const h12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    return `${h12}:${String(minute).padStart(2, "0")} ${period}`;
  }

  function populateTimeSlots(dateStr) {
    if (!resTimeSelect) return;
    const chosen = dateStr ? new Date(`${dateStr}T12:00:00`) : new Date();
    const dayIdx = Number.isNaN(chosen.getTime()) ? new Date().getDay() : chosen.getDay();
    const schedule = WEEKLY_HOURS[dayIdx] || WEEKLY_HOURS[4];

    const slots = [];
    // Allow reservations from opening until 1 hour before closing
    for (let h = schedule.open; h <= schedule.close - 1; h += 1) {
      slots.push(formatTimeLabel(h, 0));
      if (h < schedule.close - 1) {
        slots.push(formatTimeLabel(h, 30));
      }
    }

    resTimeSelect.innerHTML = slots
      .map((slot) => `<option value="${escapeHTML(slot)}">${escapeHTML(slot)}</option>`)
      .join("");

    // Default to evening prime slot if available (7:00 PM)
    if (slots.includes("7:00 PM")) {
      resTimeSelect.value = "7:00 PM";
    }
  }

  function renderSavedBookings() {
    if (!savedBookingsWrap || !savedBookingsList) return;
    if (reservations.length === 0) {
      savedBookingsWrap.hidden = true;
      savedBookingsList.innerHTML = "";
      return;
    }

    savedBookingsWrap.hidden = false;
    savedBookingsList.innerHTML = reservations
      .map(
        (b) => `
          <div class="saved-booking-item">
            <div class="saved-booking-info">
              <p><strong>${escapeHTML(b.code)}</strong> &middot; ${escapeHTML(b.date)} at ${escapeHTML(b.time)}</p>
              <p>${escapeHTML(b.guests)} Guest(s) &middot; ${escapeHTML(b.seating)}</p>
            </div>
            <button type="button" class="cancel-booking-btn" data-cancel-code="${escapeHTML(b.code)}">
              Cancel
            </button>
          </div>
        `
      )
      .join("");
  }

  if (resDateInput) {
    const todayStr = toISODate(new Date());
    resDateInput.min = todayStr;
    resDateInput.value = todayStr;
    populateTimeSlots(todayStr);

    resDateInput.addEventListener("change", () => {
      populateTimeSlots(resDateInput.value);
    });
  }

  if (savedBookingsList) {
    savedBookingsList.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-cancel-code]");
      if (!btn) return;
      const code = btn.getAttribute("data-cancel-code");
      reservations = reservations.filter((r) => r.code !== code);
      saveJSON(STORAGE_KEYS.RESERVATIONS, reservations);
      renderSavedBookings();
    });
  }

  if (resForm) {
    resForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameEl = document.getElementById("res-name");
      const phoneEl = document.getElementById("res-phone");
      const dateEl = document.getElementById("res-date");
      const timeEl = document.getElementById("res-time");
      const guestsEl = document.getElementById("res-guests");
      const seatingEl = document.getElementById("res-seating");
      const notesEl = document.getElementById("res-notes");

      const errName = document.getElementById("err-name");
      const errPhone = document.getElementById("err-phone");
      const errDate = document.getElementById("err-date");
      const errTime = document.getElementById("err-time");

      [errName, errPhone, errDate, errTime].forEach((el) => {
        if (el) el.textContent = "";
      });

      const name = nameEl.value.trim();
      const phone = phoneEl.value.trim();
      const dateVal = dateEl.value;
      const timeVal = timeEl.value;
      const guestsVal = guestsEl.value;
      const seatingVal = seatingEl.value;
      const notesVal = notesEl.value.trim();

      let hasError = false;

      if (name.length < 2) {
        if (errName) errName.textContent = "Please enter your full name.";
        hasError = true;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 7) {
        if (errPhone) errPhone.textContent = "Enter a valid phone number (e.g. 0813 946 8118).";
        hasError = true;
      }

      const todayStr = toISODate(new Date());
      if (!dateVal || dateVal < todayStr) {
        if (errDate) errDate.textContent = "Please pick today or an upcoming date.";
        hasError = true;
      }

      if (!timeVal) {
        if (errTime) errTime.textContent = "Please select a dining time.";
        hasError = true;
      }

      if (hasError) return;

      const attachedDishes = Object.entries(tray)
        .filter(([, q]) => q > 0)
        .map(([id, q]) => {
          const item = MENU_ITEMS.find((m) => m.id === id);
          return item ? `${q}× ${item.name}` : null;
        })
        .filter(Boolean);

      const booking = {
        code: "CG-" + Math.floor(1000 + Math.random() * 9000),
        name,
        phone,
        date: dateVal,
        time: timeVal,
        guests: guestsVal,
        seating: seatingVal,
        notes: notesVal,
        dishes: attachedDishes,
      };

      reservations.unshift(booking);
      saveJSON(STORAGE_KEYS.RESERVATIONS, reservations);
      renderSavedBookings();

      if (confCodeEl) confCodeEl.textContent = booking.code;
      if (confDetailsEl) {
        confDetailsEl.innerHTML = `
          <div><dt>Guest Name</dt><dd>${escapeHTML(booking.name)}</dd></div>
          <div><dt>Phone</dt><dd class="tabular-nums">${escapeHTML(booking.phone)}</dd></div>
          <div><dt>Date &amp; Time</dt><dd class="tabular-nums">${escapeHTML(booking.date)} · ${escapeHTML(booking.time)}</dd></div>
          <div><dt>Party Size</dt><dd>${escapeHTML(booking.guests)} Guest(s)</dd></div>
          <div><dt>Seating Area</dt><dd>${escapeHTML(booking.seating)}</dd></div>
          <div><dt>Location</dt><dd>Central Park, 70 Kur Mohammed Ave, Wuse</dd></div>
          ${booking.dishes.length ? `<div><dt>Pre-Selected Dishes</dt><dd>${escapeHTML(booking.dishes.join(", "))}</dd></div>` : ""}
          ${booking.notes ? `<div><dt>Requests</dt><dd>${escapeHTML(booking.notes)}</dd></div>` : ""}
        `;
      }

      resForm.hidden = true;
      if (confPanel) confPanel.hidden = false;
    });
  }

  if (newBookingBtn && resForm && confPanel) {
    newBookingBtn.addEventListener("click", () => {
      confPanel.hidden = true;
      resForm.hidden = false;
      resForm.reset();
      const todayStr = toISODate(new Date());
      if (resDateInput) {
        resDateInput.value = todayStr;
        populateTimeSlots(todayStr);
      }
    });
  }

  // =========================================================================
  // 8. Customer Reviews System
  // =========================================================================
  const reviewsGrid = document.getElementById("reviews-grid");
  const reviewFilters = document.getElementById("review-filters");
  const avgRatingEl = document.getElementById("avg-rating");
  const avgStarsEl = document.getElementById("avg-stars");
  const reviewCountLabel = document.getElementById("review-count-label");
  const starPicker = document.getElementById("star-picker");
  const reviewForm = document.getElementById("review-form");
  const reviewFeedback = document.getElementById("review-feedback");

  function renderStarsText(rating) {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  }

  function renderReviews() {
    if (!reviewsGrid) return;

    const total = reviews.length;
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    const avg = total > 0 ? (sum / total).toFixed(1) : "5.0";

    if (avgRatingEl) avgRatingEl.textContent = avg;
    if (avgStarsEl) avgStarsEl.textContent = renderStarsText(Math.round(Number(avg)));
    if (reviewCountLabel) {
      reviewCountLabel.textContent = `Based on ${total} guest ${total === 1 ? "review" : "reviews"}`;
    }

    const filtered =
      activeReviewFilter === "all"
        ? reviews
        : reviews.filter((r) => r.category === activeReviewFilter);

    reviewsGrid.innerHTML = filtered
      .map(
        (rev) => `
          <article class="review-card">
            <div class="review-top">
              <span class="review-stars" aria-label="${rev.rating} out of 5 stars">${renderStarsText(rev.rating)}</span>
              <span class="review-date">${escapeHTML(rev.date)}</span>
            </div>
            <p class="review-quote">&ldquo;${escapeHTML(rev.comment)}&rdquo;</p>
            <div class="review-author">
              <strong>${escapeHTML(rev.name)}</strong>
              <span>${escapeHTML(rev.category)}</span>
            </div>
          </article>
        `
      )
      .join("");
  }

  if (reviewFilters) {
    reviewFilters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-review-filter]");
      if (!btn) return;
      activeReviewFilter = btn.getAttribute("data-review-filter") || "all";
      reviewFilters.querySelectorAll(".filter-tab").forEach((tab) => {
        const active = tab === btn;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      renderReviews();
    });
  }

  if (starPicker) {
    const starBtns = starPicker.querySelectorAll(".star-btn");
    const updateStarVisuals = (val) => {
      starBtns.forEach((btn) => {
        const starVal = Number(btn.getAttribute("data-star"));
        btn.classList.toggle("is-selected", starVal <= val);
      });
    };

    starPicker.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-star]");
      if (!btn) return;
      selectedStarRating = Number(btn.getAttribute("data-star")) || 5;
      updateStarVisuals(selectedStarRating);
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("rev-name");
      const catInput = document.getElementById("rev-category");
      const commentInput = document.getElementById("rev-comment");
      const errRevName = document.getElementById("err-rev-name");
      const errRevComment = document.getElementById("err-rev-comment");

      if (errRevName) errRevName.textContent = "";
      if (errRevComment) errRevComment.textContent = "";
      if (reviewFeedback) reviewFeedback.textContent = "";

      const name = nameInput.value.trim();
      const comment = commentInput.value.trim();
      const category = catInput.value;

      let invalid = false;
      if (name.length < 2) {
        if (errRevName) errRevName.textContent = "Please enter your name.";
        invalid = true;
      }
      if (comment.length < 8) {
        if (errRevComment) errRevComment.textContent = "Please write a brief review (at least 8 characters).";
        invalid = true;
      }
      if (invalid) return;

      const newReview = {
        id: "rev-" + Date.now(),
        name,
        category,
        rating: selectedStarRating,
        date: "Just now",
        comment,
      };

      reviews.unshift(newReview);
      saveJSON(STORAGE_KEYS.REVIEWS, reviews);
      renderReviews();
      reviewForm.reset();
      selectedStarRating = 5;
      starPicker?.querySelectorAll(".star-btn").forEach((b) => b.classList.add("is-selected"));
      if (reviewFeedback) {
        reviewFeedback.textContent = "Thank you — your review is now live.";
      }
    });
  }

  // =========================================================================
  // 9. Copy Address & Footer Year
  // =========================================================================
  const copyAddressBtn = document.getElementById("copy-address-btn");
  const copyToast = document.getElementById("copy-toast");
  const ADDRESS_TEXT = "Central Park, 70 Kur Mohammed Ave, Wuse, Abuja 900103, Federal Capital Territory";

  copyAddressBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_TEXT);
      if (copyToast) copyToast.textContent = "Address copied to clipboard.";
    } catch {
      if (copyToast) copyToast.textContent = ADDRESS_TEXT;
    }
  });

  const footerYearEl = document.getElementById("footer-year");
  if (footerYearEl) {
    footerYearEl.textContent = String(new Date().getFullYear());
  }

  // =========================================================================
  // 10. Initial Render
  // =========================================================================
  updateHoursDisplay();
  renderMenu();
  renderTray();
  renderSavedBookings();
  renderReviews();
})();
