const CATEGORIES = ["Semua", "Ayam", "Ikan", "Bebek", "Minuman", "Tambahan"];

const ORDER_STEPS = [
  { title: "Pesanan diterima", text: "Pesananmu sudah masuk ke warung." },
  { title: "Sedang disiapkan", text: "Dapur sedang menyiapkan pesananmu." },
  { title: "Siap disajikan", text: "Pesanan siap, sebentar lagi diantar ke meja." },
  { title: "Pesanan selesai", text: "Selamat menikmati! Pembayaran dilakukan di kasir." },
];

const state = {
  cart: [],
  orders: [],
  search: "",
  category: "Semua",
};

const app = document.getElementById("app");
const nav = document.getElementById("bottom-nav");
let toastTimer = null;

const formatRupiah = (value) => "Rp" + value.toLocaleString("id-ID");
const findMenu = (id) => MENU_DATA.find((item) => item.id === id);
const cartCount = () => state.cart.reduce((total, line) => total + line.qty, 0);
const cartSubtotal = () =>
  state.cart.reduce((total, line) => total + findMenu(line.menuId).price * line.qty, 0);
const escapeHtml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );

function filteredMenu() {
  const query = state.search.trim().toLowerCase();
  return MENU_DATA.filter((item) => {
    const inCategory = state.category === "Semua" || item.category === state.category;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return inCategory && matchesQuery;
  });
}

function setScreen(name) {
  document.body.classList.remove(
    "screen-detail",
    "screen-cart",
    "screen-checkout",
    "screen-status",
    "screen-orders",
    "screen-account",
  );
  if (name) document.body.classList.add(`screen-${name}`);
}

function renderHome() {
  setScreen(null);
  app.innerHTML = `
    <div class="container">
      <header class="home-header">
        <div>
          <p class="eyebrow">Selamat datang</p>
          <h1 class="home-header__brand">Sambal Setan</h1>
          <p class="home-header__meta">
            <svg aria-hidden="true"><use href="#icon-pin"/></svg>
            Meja 08
          </p>
        </div>
        <button class="btn btn--icon cart-btn" type="button" id="cart-button" aria-label="Keranjang kosong">
          <svg aria-hidden="true" width="22" height="22"><use href="#icon-cart"/></svg>
          <span class="cart-btn__badge" id="cart-badge" hidden>0</span>
        </button>
      </header>

      <section class="hero" aria-label="Promo hari ini">
        <img class="hero__img" src="${HERO_IMAGE}" alt="Ayam bakar pedas berasap di atas panggangan" data-fallback>
        <div class="hero__content">
          <p class="hero__eyebrow">Spesial hari ini</p>
          <h2 class="hero__title">Pedasnya Bikin Nagih!</h2>
          <p class="hero__text">Sambal setan racikan warung, level pedas diatur saat memesan.</p>
        </div>
      </section>

      <form class="home-search search" role="search" id="search-form">
        <label class="sr-only" for="menu-search">Cari menu</label>
        <svg class="search__icon" aria-hidden="true"><use href="#icon-search"/></svg>
        <input class="input" type="search" id="menu-search" placeholder="Cari makanan favoritmu..." autocomplete="off" value="${state.search}">
      </form>

      <div class="chip-row home-categories" role="group" aria-label="Filter kategori">
        ${CATEGORIES.map(
          (category) => `
          <button class="chip" type="button" data-category="${category}" aria-pressed="${category === state.category}">${category}</button>
        `,
        ).join("")}
      </div>

      <div class="section-head" id="menu-section">
        <h2>Menu Kami</h2>
        <span class="text-muted" id="menu-count"></span>
      </div>

      <div class="menu-grid" id="menu-grid"></div>
      <div id="menu-empty" hidden></div>
    </div>

    <div class="cart-bar" id="cart-bar" hidden>
      <div>
        <p class="cart-bar__count"><span id="cart-bar-count">0</span> item</p>
        <p class="cart-bar__subtotal" id="cart-bar-subtotal">Rp0</p>
      </div>
      <button class="btn btn--primary" type="button" id="cart-cta">Lihat Keranjang</button>
    </div>
  `;

  document.getElementById("search-form").addEventListener("submit", (event) => {
    event.preventDefault();
  });

  attachImageFallbacks(app);
  renderMenu();
  updateCartUI();
}

function cardTemplate(item) {
  return `
    <article class="card menu-card">
      <button class="menu-card__media" type="button" data-open="${item.id}" aria-label="Lihat detail ${item.name}">
        <img src="${item.image}" alt="${item.alt}" loading="lazy" width="300" height="225" data-fallback>
      </button>
      <div class="menu-card__body">
        <h3 class="menu-card__name">${item.name}</h3>
        <p class="menu-card__desc">${item.description}</p>
        <div class="menu-card__footer">
          <span class="menu-card__price">${formatRupiah(item.price)}</span>
          <button class="menu-card__add" type="button" data-add="${item.id}" aria-label="Tambah ${item.name} ke keranjang">
            <svg aria-hidden="true" width="20" height="20"><use href="#icon-plus"/></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  const empty = document.getElementById("menu-empty");
  const count = document.getElementById("menu-count");
  if (!grid) return;

  const items = filteredMenu();
  count.textContent = `${items.length} menu`;
  grid.innerHTML = items.map(cardTemplate).join("");
  grid.hidden = items.length === 0;
  empty.hidden = items.length !== 0;
  empty.innerHTML = items.length
    ? ""
    : `
      <div class="empty">
        <div class="empty__icon"><svg aria-hidden="true" width="28" height="28"><use href="#icon-search"/></svg></div>
        <p><strong>Menu tidak ditemukan</strong></p>
        <p>Coba kata kunci lain atau reset filter.</p>
        <button class="btn btn--ghost" type="button" data-reset-filter>Reset filter</button>
      </div>
    `;

  attachImageFallbacks(grid);
}

function attachImageFallbacks(root) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    if (img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = "1";
    img.addEventListener(
      "error",
      () => {
        img.src = IMAGE_FALLBACK;
        img.classList.add("is-fallback");
      },
      { once: true },
    );
  });
}

function addToCart(menuId, options = {}) {
  const qty = options.qty ?? 1;
  const spice = options.spice ?? null;
  const note = (options.note ?? "").trim();
  const key = `${menuId}|${spice ?? ""}|${note}`;

  let line = state.cart.find((entry) => entry.key === key);
  if (line) {
    line.qty += qty;
  } else {
    state.cart.push({ key, menuId, qty, spice, note });
  }
  updateCartUI();
  showToast(`${findMenu(menuId).name} ditambahkan ke keranjang`);
}

function updateCartUI() {
  const count = cartCount();
  const badge = document.getElementById("cart-badge");
  const cartButton = document.getElementById("cart-button");
  const bar = document.getElementById("cart-bar");
  if (!badge || !cartButton || !bar) return;

  badge.hidden = count === 0;
  badge.textContent = count;
  cartButton.setAttribute(
    "aria-label",
    count === 0 ? "Keranjang kosong" : `Keranjang, ${count} item`,
  );

  bar.hidden = count === 0;
  document.body.classList.toggle("has-cart", count > 0);
  if (count > 0) {
    document.getElementById("cart-bar-count").textContent = count;
    document.getElementById("cart-bar-subtotal").textContent = formatRupiah(cartSubtotal());
  }
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function setActiveNav(screen) {
  nav.querySelectorAll("[data-screen]").forEach((item) => {
    const active = item.dataset.screen === screen;
    item.classList.toggle("is-active", active);
    if (active) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });
}

app.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add);
    return;
  }

  const openButton = event.target.closest("[data-open]");
  if (openButton) {
    state.homeScroll = window.scrollY;
    renderDetail(openButton.dataset.open);
    return;
  }

  const chip = event.target.closest("[data-category]");
  if (chip) {
    state.category = chip.dataset.category;
    app.querySelectorAll("[data-category]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.category === state.category));
    });
    renderMenu();
    return;
  }

  if (event.target.closest("[data-reset-filter]")) {
    state.search = "";
    state.category = "Semua";
    const input = document.getElementById("menu-search");
    if (input) input.value = "";
    app.querySelectorAll("[data-category]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.category === "Semua"));
    });
    renderMenu();
    return;
  }

  if (event.target.closest("#cart-cta") || event.target.closest("#cart-button")) {
    state.homeScroll = window.scrollY;
    renderCart();
    return;
  }

  const cartQtyButton = event.target.closest("[data-cart-qty]");
  if (cartQtyButton) {
    changeCartQty(Number(cartQtyButton.dataset.index), Number(cartQtyButton.dataset.cartQty));
    return;
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    removeCartLine(Number(removeButton.dataset.index));
    return;
  }

  if (event.target.closest("[data-go-menu]")) {
    goHome();
    return;
  }

  if (event.target.closest("[data-view-status]")) {
    renderStatus();
    setActiveNav("orders");
    return;
  }

  if (event.target.closest("#cart-back")) {
    goHome();
  }
});

app.addEventListener("input", (event) => {
  if (event.target.id !== "menu-search") return;
  state.search = event.target.value;
  renderMenu();
});

nav.addEventListener("click", (event) => {
  const item = event.target.closest("[data-screen]");
  if (!item) return;
  const screen = item.dataset.screen;

  if (screen === "home") {
    goHome();
    window.scrollTo({ top: 0 });
    return;
  }

  if (screen === "menu") {
    goHome();
    setActiveNav("menu");
    document.getElementById("menu-section").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (screen === "orders") {
    renderOrders();
    setActiveNav("orders");
    return;
  }

  if (screen === "account") {
    renderAccount();
    setActiveNav("account");
    return;
  }

  showToast("Halaman belum tersedia.");
});

function renderOrders() {
  const order = state.orders[0];
  setScreen("orders");

  if (!order) {
    renderStatus();
    return;
  }

  const currentStep = ORDER_STEPS[order.status];
  app.innerHTML = `
    <div class="container orders">
      <header class="orders__header">
        <div>
          <p class="eyebrow">Riwayat simulasi</p>
          <h1>Pesanan</h1>
        </div>
        <span class="badge-sim badge-sim--light">Simulasi</span>
      </header>
      <article class="card order-card">
        <div class="order-card__head">
          <div>
            <p class="order-card__id">${order.id}</p>
            <p class="order-card__meta">${order.table} · ${order.items.reduce((sum, item) => sum + item.qty, 0)} item</p>
          </div>
          <span class="order-card__status">${currentStep.title}</span>
        </div>
        <div class="order-card__total">
          <span>Total pesanan</span>
          <strong>${formatRupiah(order.total)}</strong>
        </div>
        <button class="btn btn--primary btn--block" type="button" data-view-status>Lihat status pesanan</button>
      </article>
    </div>
  `;
}

function renderAccount() {
  setScreen("account");
  app.innerHTML = `
    <div class="container account">
      <header class="orders__header">
        <div>
          <p class="eyebrow">Profil pelanggan</p>
          <h1>Akun</h1>
        </div>
        <div class="account__avatar" aria-hidden="true">
          <svg width="26" height="26"><use href="#icon-user"/></svg>
        </div>
      </header>
      <div class="empty account__empty">
        <div class="empty__icon"><svg aria-hidden="true" width="28" height="28"><use href="#icon-user"/></svg></div>
        <p><strong>Fitur akun belum tersedia</strong></p>
        <p>Prototype ini hanya mencakup pemesanan tanpa login atau registrasi.</p>
      </div>
    </div>
  `;
}

function renderCart() {
  setScreen("cart");
  app.innerHTML = `
    <div class="container cart">
      <div class="detail__topbar">
        <button class="btn btn--icon btn--ghost" type="button" id="cart-back" aria-label="Kembali">
          <svg aria-hidden="true" width="22" height="22"><use href="#icon-arrow-left"/></svg>
        </button>
        <h1 class="cart__title">Keranjang</h1>
        <span class="text-muted" id="cart-count"></span>
      </div>

      <div id="cart-content"></div>
    </div>

    <div class="detail-cta cart-cta" id="cart-footer" hidden>
      <div class="cart__summary">
        <span class="text-muted">Subtotal</span>
        <strong id="cart-total">Rp0</strong>
      </div>
      <button class="btn btn--primary btn--block" type="button" id="cart-checkout">Lanjut ke Checkout</button>
    </div>
  `;

  document.getElementById("cart-checkout").addEventListener("click", () => {
    renderCheckout();
  });

  renderCartItems();
}

function cartItemTemplate(line, index) {
  const item = findMenu(line.menuId);
  const options = [line.spice ? `Tingkat pedas: ${line.spice}` : "", line.note]
    .filter(Boolean)
    .map(escapeHtml)
    .join(" · ");

  return `
    <li class="cart-item card">
      <img class="cart-item__thumb" src="${item.image}" alt="" loading="lazy" width="80" height="80" data-fallback>
      <div class="cart-item__body">
        <div class="cart-item__head">
          <h2 class="cart-item__name">${escapeHtml(item.name)}</h2>
          <button class="cart-item__remove" type="button" data-remove data-index="${index}" aria-label="Hapus ${escapeHtml(item.name)} dari keranjang">
            <svg aria-hidden="true" width="20" height="20"><use href="#icon-trash"/></svg>
          </button>
        </div>
        ${options ? `<p class="cart-item__options">${options}</p>` : ""}
        <div class="cart-item__foot">
          <span class="cart-item__price">${formatRupiah(item.price * line.qty)}</span>
          <div class="qty qty--sm" role="group" aria-label="Jumlah ${escapeHtml(item.name)}">
            <button class="qty__btn" type="button" data-cart-qty="-1" data-index="${index}" aria-label="Kurangi jumlah" ${line.qty <= 1 ? "disabled" : ""}>
              <svg aria-hidden="true" width="18" height="18"><use href="#icon-minus"/></svg>
            </button>
            <span class="qty__value">${line.qty}</span>
            <button class="qty__btn" type="button" data-cart-qty="1" data-index="${index}" aria-label="Tambah jumlah">
              <svg aria-hidden="true" width="18" height="18"><use href="#icon-plus"/></svg>
            </button>
          </div>
        </div>
      </div>
    </li>
  `;
}

function renderCartItems() {
  const content = document.getElementById("cart-content");
  const footer = document.getElementById("cart-footer");
  const countLabel = document.getElementById("cart-count");
  if (!content || !footer) return;

  const count = cartCount();
  countLabel.textContent = count === 0 ? "" : `${count} item`;

  if (count === 0) {
    footer.hidden = true;
    content.innerHTML = `
      <div class="empty">
        <div class="empty__icon"><svg aria-hidden="true" width="28" height="28"><use href="#icon-cart"/></svg></div>
        <p><strong>Keranjang masih kosong</strong></p>
        <p>Yuk pilih menu favoritmu dulu.</p>
        <button class="btn btn--primary" type="button" data-go-menu>Kembali ke menu</button>
      </div>
    `;
    return;
  }

  footer.hidden = false;
  content.innerHTML = `<ul class="cart-list">${state.cart.map(cartItemTemplate).join("")}</ul>`;
  document.getElementById("cart-total").textContent = formatRupiah(cartSubtotal());
  attachImageFallbacks(content);
}

function changeCartQty(index, delta) {
  const line = state.cart[index];
  if (!line) return;
  line.qty = Math.max(1, line.qty + delta);
  renderCartItems();
}

function removeCartLine(index) {
  const line = state.cart[index];
  if (!line) return;
  state.cart.splice(index, 1);
  renderCartItems();
  showToast(`${findMenu(line.menuId).name} dihapus dari keranjang`);
}

function renderCheckout() {
  if (state.cart.length === 0) {
    renderCart();
    return;
  }

  setScreen("checkout");
  const subtotal = cartSubtotal();

  app.innerHTML = `
    <div class="container checkout">
      <div class="detail__topbar">
        <button class="btn btn--icon btn--ghost" type="button" id="checkout-back" aria-label="Kembali ke keranjang">
          <svg aria-hidden="true" width="22" height="22"><use href="#icon-arrow-left"/></svg>
        </button>
        <h1 class="cart__title">Checkout</h1>
      </div>

      <div class="card table-card">
        <svg aria-hidden="true" width="24" height="24"><use href="#icon-pin"/></svg>
        <div>
          <p class="eyebrow">Nomor meja</p>
          <p class="table-card__value">Meja 08</p>
        </div>
      </div>

      <section class="checkout__section">
        <h2 class="checkout__heading">Ringkasan pesanan</h2>
        <ul class="checkout-lines">
          ${state.cart.map(checkoutLineTemplate).join("")}
        </ul>
      </section>

      <section class="checkout__section">
        <label class="field__label" for="order-note">Catatan pesanan (opsional)</label>
        <textarea class="textarea" id="order-note" placeholder="Contoh: pesanan tanpa sambal untuk anak"></textarea>
      </section>

      <div class="card pay-info">
        <svg aria-hidden="true" width="24" height="24"><use href="#icon-wallet"/></svg>
        <div>
          <p class="pay-info__title">Pembayaran di kasir</p>
          <p class="pay-info__text">Pembayaran dilakukan di kasir.</p>
        </div>
      </div>

      <div class="checkout__totals">
        <div class="checkout__row">
          <span class="text-muted">Subtotal</span>
          <span>${formatRupiah(subtotal)}</span>
        </div>
        <div class="checkout__row checkout__row--total">
          <span>Total</span>
          <strong>${formatRupiah(subtotal)}</strong>
        </div>
      </div>
    </div>

    <div class="detail-cta cart-cta">
      <button class="btn btn--primary btn--block" type="button" id="checkout-confirm">Konfirmasi Pesanan</button>
    </div>
  `;

  document.getElementById("checkout-back").addEventListener("click", () => renderCart());

  document.getElementById("checkout-confirm").addEventListener("click", () => {
    const note = document.getElementById("order-note").value.trim();
    const order = createOrder(note);
    state.cart = [];
    renderStatus();
    setActiveNav("orders");
    showToast(`Pesanan ${order.id} berhasil dibuat`);
  });
}

function checkoutLineTemplate(line) {
  const item = findMenu(line.menuId);
  const meta = [line.spice ? `Tingkat pedas: ${line.spice}` : "", line.note]
    .filter(Boolean)
    .map(escapeHtml)
    .join(" · ");

  return `
    <li class="checkout-line">
      <span class="checkout-line__qty">${line.qty}×</span>
      <div class="checkout-line__body">
        <p class="checkout-line__name">${escapeHtml(item.name)}</p>
        ${meta ? `<p class="checkout-line__meta">${meta}</p>` : ""}
      </div>
      <span class="checkout-line__price">${formatRupiah(item.price * line.qty)}</span>
    </li>
  `;
}

function createOrder(note) {
  const order = {
    id: `SS-${String(24 + state.orders.length).padStart(3, "0")}`,
    table: "Meja 08",
    items: state.cart.map((line) => ({ ...line })),
    note,
    total: cartSubtotal(),
    status: 0,
    createdAt: Date.now(),
  };
  state.orders.unshift(order);
  return order;
}

function renderStatus() {
  const order = state.orders[0];
  setScreen("status");

  if (!order) {
    app.innerHTML = `
      <div class="container">
        <div class="detail__topbar">
          <button class="btn btn--icon btn--ghost" type="button" id="status-back" aria-label="Kembali ke menu">
            <svg aria-hidden="true" width="22" height="22"><use href="#icon-arrow-left"/></svg>
          </button>
          <h1 class="cart__title">Status Pesanan</h1>
        </div>
        <div class="empty">
          <div class="empty__icon"><svg aria-hidden="true" width="28" height="28"><use href="#icon-order"/></svg></div>
          <p><strong>Belum ada pesanan</strong></p>
          <p>Pesanan yang kamu buat akan muncul di sini.</p>
          <button class="btn btn--primary" type="button" data-go-menu>Pesan sekarang</button>
        </div>
      </div>
    `;
    document.getElementById("status-back").addEventListener("click", () => goHome());
    return;
  }

  const isFinished = order.status >= ORDER_STEPS.length - 1;

  app.innerHTML = `
    <div class="container status">
      <div class="detail__topbar">
        <button class="btn btn--icon btn--ghost" type="button" id="status-back" aria-label="Kembali ke menu">
          <svg aria-hidden="true" width="22" height="22"><use href="#icon-arrow-left"/></svg>
        </button>
        <h1 class="cart__title">Status Pesanan</h1>
      </div>

      <div class="status-card">
        <div class="status-card__head">
          <div>
            <p class="eyebrow">Nomor pesanan</p>
            <p class="status-card__id">${order.id}</p>
          </div>
          <span class="badge-sim">Simulasi</span>
        </div>
        <p class="status-card__table">
          <svg aria-hidden="true"><use href="#icon-pin"/></svg>
          ${order.table}
        </p>
      </div>
      <p class="status-note">Status ini simulasi dan tidak terhubung ke dapur sungguhan.</p>

      <ol class="timeline" aria-label="Tahapan pesanan">
        ${ORDER_STEPS.map((step, index) => {
          const stateClass =
            index < order.status ? "is-done" : index === order.status ? "is-current" : "";
          const marker =
            index < order.status
              ? '<svg width="16" height="16"><use href="#icon-check"/></svg>'
              : index + 1;
          return `
            <li class="timeline__step ${stateClass}" ${index === order.status ? 'aria-current="step"' : ""}>
              <span class="timeline__marker" aria-hidden="true">${marker}</span>
              <div class="timeline__content">
                <p class="timeline__title">${step.title}</p>
                <p class="timeline__text">${step.text}</p>
              </div>
            </li>
          `;
        }).join("")}
      </ol>

      <section class="checkout__section">
        <h2 class="checkout__heading">Rincian pesanan</h2>
        <ul class="checkout-lines">
          ${order.items.map(checkoutLineTemplate).join("")}
        </ul>
        ${order.note ? `<p class="order-note">Catatan: ${escapeHtml(order.note)}</p>` : ""}
        <div class="checkout__totals">
          <div class="checkout__row checkout__row--total">
            <span>Total</span>
            <strong>${formatRupiah(order.total)}</strong>
          </div>
        </div>
      </section>

      <button class="btn btn--primary btn--block status__advance" type="button" id="advance-status" ${isFinished ? "disabled" : ""}>
        ${isFinished ? "Pesanan selesai" : "Perbarui Status (Demo)"}
      </button>
    </div>
  `;

  document.getElementById("status-back").addEventListener("click", () => goHome());

  document.getElementById("advance-status").addEventListener("click", () => {
    if (order.status >= ORDER_STEPS.length - 1) return;
    order.status += 1;
    renderStatus();
    showToast("Status pesanan diperbarui (simulasi)");
  });
}

function renderDetail(menuId) {
  const item = findMenu(menuId);
  if (!item) return;

  const spiceLevels = ["Tidak pedas", "Sedang", "Pedas", "Extra pedas"];
  let qty = 1;
  let spice = item.spicy ? "Sedang" : null;

  setScreen("detail");
  app.innerHTML = `    <div class="container detail">
      <div class="detail__topbar">
        <button class="btn btn--icon btn--ghost" type="button" id="detail-back" aria-label="Kembali ke menu">
          <svg aria-hidden="true" width="22" height="22"><use href="#icon-arrow-left"/></svg>
        </button>
        <span class="text-muted">Detail menu</span>
      </div>

      <img class="detail__photo" src="${item.image}" alt="${item.alt}" data-fallback>

      <div class="detail__head">
        <h1 class="detail__name">${item.name}</h1>
        <p class="detail__price">${formatRupiah(item.price)}</p>
      </div>
      <p class="detail__desc">${item.description}</p>

      ${
        item.spicy
          ? `<section class="detail__section">
              <h2 class="field__label" id="spice-label">Tingkat pedas</h2>
              <div class="chip-row chip-row--wrap" role="group" aria-labelledby="spice-label">
                ${spiceLevels
                  .map(
                    (level) =>
                      `<button class="chip" type="button" data-spice="${level}" aria-pressed="${level === spice}">${level}</button>`,
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }

      <section class="detail__section">
        <h2 class="field__label" id="qty-label">Jumlah</h2>
        <div class="qty" role="group" aria-labelledby="qty-label">
          <button class="qty__btn" type="button" data-qty="-1" aria-label="Kurangi jumlah" disabled>
            <svg aria-hidden="true" width="20" height="20"><use href="#icon-minus"/></svg>
          </button>
          <span class="qty__value" id="detail-qty" aria-live="polite">1</span>
          <button class="qty__btn" type="button" data-qty="1" aria-label="Tambah jumlah">
            <svg aria-hidden="true" width="20" height="20"><use href="#icon-plus"/></svg>
          </button>
        </div>
      </section>

      <section class="detail__section">
        <label class="field__label" for="item-note">Catatan (opsional)</label>
        <textarea class="textarea" id="item-note" placeholder="Contoh: sambal dipisah, jangan terlalu matang"></textarea>
      </section>
    </div>

    <div class="detail-cta">
      <button class="btn btn--primary btn--block" type="button" id="detail-add">
        Tambah ke Keranjang · <span id="detail-total">${formatRupiah(item.price)}</span>
      </button>
    </div>
  `;

  const qtyValue = document.getElementById("detail-qty");
  const total = document.getElementById("detail-total");
  const minus = app.querySelector('[data-qty="-1"]');

  const syncQty = () => {
    qtyValue.textContent = qty;
    total.textContent = formatRupiah(item.price * qty);
    minus.disabled = qty <= 1;
  };

  app.querySelectorAll("[data-spice]").forEach((button) => {
    button.addEventListener("click", () => {
      spice = button.dataset.spice;
      app.querySelectorAll("[data-spice]").forEach((other) => {
        other.setAttribute("aria-pressed", String(other === button));
      });
    });
  });

  app.querySelectorAll("[data-qty]").forEach((button) => {
    button.addEventListener("click", () => {
      qty = Math.max(1, qty + Number(button.dataset.qty));
      syncQty();
    });
  });

  document.getElementById("detail-back").addEventListener("click", () => goHome());

  document.getElementById("detail-add").addEventListener("click", () => {
    const note = document.getElementById("item-note").value;
    goHome();
    addToCart(menuId, { qty, spice, note });
  });

  attachImageFallbacks(app);
  window.scrollTo({ top: 0 });
}

function goHome() {
  setScreen(null);
  renderHome();
  setActiveNav("home");
  window.scrollTo({ top: state.homeScroll ?? 0 });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHome();
  setActiveNav("home");
});
