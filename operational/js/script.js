const OPERATIONAL_ORDERS = [
  {
    id: "SS-024",
    table: "Meja 08",
    time: "12:42",
    total: 41000,
    status: "Sedang diproses",
    type: "process",
    items: [
      { name: "Ayam Geprek Sambal Setan", qty: 2, price: 18000 },
      { name: "Es Teh Manis", qty: 1, price: 5000 },
    ],
    note: "Sambal dipisah.",
    wait: 8,
    paymentStatus: "unpaid",
    paymentMethod: "",
    transactionId: "",
  },
  {
    id: "SS-023",
    table: "Meja 03",
    time: "12:35",
    total: 28000,
    status: "Siap disajikan",
    type: "ready",
    items: [{ name: "Lele Goreng Sambal Setan", qty: 1, price: 15000 }, { name: "Nasi Putih", qty: 1, price: 4000 }],
    note: "",
    wait: 5,
    paymentStatus: "unpaid",
    paymentMethod: "",
    transactionId: "",
  },
  {
    id: "SS-022",
    table: "Meja 11",
    time: "12:21",
    total: 55000,
    status: "Selesai",
    type: "done",
    items: [{ name: "Bebek Goreng Pedas", qty: 2, price: 25000 }, { name: "Es Teh Manis", qty: 1, price: 5000 }],
    note: "",
    wait: 18,
    paymentStatus: "paid",
    paymentMethod: "Tunai",
    transactionId: "TRX-022",
  },
  {
    id: "SS-021",
    table: "Meja 02",
    time: "12:08",
    total: 33000,
    status: "Sedang diproses",
    type: "process",
    items: [{ name: "Ayam Goreng Sambal Bawang", qty: 1, price: 17000 }, { name: "Nasi Goreng Setan", qty: 1, price: 20000 }],
    note: "Pedas sedang.",
    wait: 12,
    paymentStatus: "unpaid",
    paymentMethod: "",
    transactionId: "",
  },
  {
    id: "SS-020",
    table: "Meja 06",
    time: "11:56",
    total: 22000,
    status: "Menunggu",
    type: "waiting",
    items: [{ name: "Ayam Geprek Sambal Setan", qty: 1, price: 18000 }, { name: "Nasi Putih", qty: 1, price: 4000 }],
    note: "Jangan terlalu matang.",
    wait: 24,
    paymentStatus: "unpaid",
    paymentMethod: "",
    transactionId: "",
  },
];

const ORDER_FILTERS = [
  { value: "all", label: "Semua Pesanan" },
  { value: "waiting", label: "Menunggu" },
  { value: "process", label: "Diproses" },
  { value: "ready", label: "Siap Disajikan" },
  { value: "done", label: "Selesai" },
];

const orderManagerState = { filter: "all", query: "", selectedId: null };
const paymentState = { selectedId: null, method: "cash", received: "", error: "" };
const historyState = { query: "", date: "all", method: "all", status: "all", selectedId: null };

const DASHBOARD_DATA = {
  stats: [
    { label: "Pesanan masuk", value: 24, hint: "Hari ini", icon: "receipt" },
    { label: "Sedang diproses", value: 8, hint: "Perlu perhatian", icon: "chef" },
    { label: "Siap disajikan", value: 5, hint: "Menunggu diantar", icon: "clock" },
    { label: "Pesanan selesai", value: 11, hint: "Hari ini", icon: "check" },
  ],
  orders: OPERATIONAL_ORDERS.slice(0, 4),
  activity: [
    { label: "Masuk", value: 24, percentage: 100, type: "" },
    { label: "Diproses", value: 8, percentage: 33, type: "process" },
    { label: "Siap", value: 5, percentage: 21, type: "ready" },
    { label: "Selesai", value: 11, percentage: 46, type: "done" },
  ],
};

const VIEW_META = {
  dashboard: {
    title: "Dashboard Operasional",
    icon: "grid",
    label: "Ringkasan operasional",
    description: "Pantau alur pesanan dari meja sampai selesai.",
  },
  orders: { title: "Pesanan", icon: "receipt", label: "Manajemen pesanan", description: "Terima dan perbarui status order pelanggan." },
  kitchen: { title: "Antrean Dapur", icon: "chef", label: "Operasional dapur", description: "Kelola pesanan yang sedang disiapkan." },
  payments: { title: "Pembayaran", icon: "wallet", label: "Kasir", description: "Periksa tagihan dan konfirmasi pembayaran." },
  history: { title: "Riwayat Transaksi", icon: "history", label: "Catatan kasir", description: "Lihat transaksi yang sudah diselesaikan." },
};

const KITCHEN_GROUPS = [
  { type: "waiting", title: "Menunggu", description: "Pesanan baru yang belum dimulai." },
  { type: "process", title: "Sedang Dimasak", description: "Pesanan yang sedang dikerjakan." },
  { type: "ready", title: "Siap Disajikan", description: "Pesanan siap diantar ke meja." },
];

const viewRoot = document.getElementById("view-root");
const pageTitle = document.getElementById("page-title");

function formatRupiah(value) {
  return `Rp${value.toLocaleString("id-ID")}`;
}

function icon(name) {
  return `<svg aria-hidden="true"><use href="#icon-${name}"/></svg>`;
}

function renderDashboard() {
  viewRoot.innerHTML = `
    <section class="view" aria-labelledby="dashboard-heading">
      <h2 class="sr-only" id="dashboard-heading">Ringkasan dashboard</h2>
      <div class="stats-grid">
        ${DASHBOARD_DATA.stats.map((stat) => `
          <article class="stat-card">
            <div class="stat-card__top">
              <span class="stat-card__label">${stat.label}</span>
              <span class="stat-card__icon">${icon(stat.icon)}</span>
            </div>
            <strong class="stat-card__value">${stat.value}</strong>
            <p class="stat-card__hint">${stat.hint}</p>
          </article>
        `).join("")}
      </div>

      <div class="dashboard-grid">
        <section class="panel" aria-labelledby="recent-heading">
          <div class="panel__heading">
            <div>
              <h2 id="recent-heading">Pesanan terbaru</h2>
              <p>Aktivitas terbaru dalam mode simulasi.</p>
            </div>
            <button class="panel-link" type="button" data-view="orders">Lihat semua</button>
          </div>
          <div class="table-wrap">
            <table class="orders-table">
              <thead>
                <tr><th>Pesanan</th><th>Meja</th><th>Waktu</th><th>Total</th><th>Status</th></tr>
              </thead>
              <tbody>
                ${DASHBOARD_DATA.orders.map((order) => `
                  <tr>
                    <td><span class="order-number">${order.id}</span></td>
                    <td><span class="order-table">${order.table}</span></td>
                    <td>${order.time}</td>
                    <td>${formatRupiah(order.total)}</td>
                    <td><span class="status-pill status-pill--${order.type}">${order.status}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="panel" aria-labelledby="activity-heading">
          <div class="panel__heading">
            <div>
              <h2 id="activity-heading">Aktivitas pesanan</h2>
              <p>Distribusi status hari ini.</p>
            </div>
          </div>
          <div class="activity-chart">
            ${DASHBOARD_DATA.activity.map((item) => `
              <div class="activity-row">
                <span class="activity-row__label">${item.label}</span>
                <div class="progress-track" role="progressbar" aria-label="${item.label}" aria-valuenow="${item.value}" aria-valuemin="0" aria-valuemax="24">
                  <div class="progress-bar progress-bar--${item.type}" style="width: ${item.percentage}%"></div>
                </div>
                <strong class="activity-row__value">${item.value}</strong>
              </div>
            `).join("")}
          </div>
          <p class="simulation-note">Data di layar ini adalah dummy untuk referensi layout. Belum terhubung ke sistem kasir atau dapur.</p>
        </section>
      </div>
    </section>
  `;
}

function renderPlaceholder(view) {
  const meta = VIEW_META[view];
  viewRoot.innerHTML = `
    <section class="view placeholder-view" aria-labelledby="placeholder-heading">
      <div>
        <div class="placeholder-view__icon">${icon(meta.icon)}</div>
        <p class="eyebrow">${meta.label}</p>
        <h2 id="placeholder-heading">${meta.title}</h2>
        <p>${meta.description}</p>
      </div>
    </section>
  `;
}

function orderMatches(order) {
  const query = orderManagerState.query.trim().toLowerCase();
  const matchesFilter = orderManagerState.filter === "all" || order.type === orderManagerState.filter;
  const matchesQuery =
    !query ||
    order.id.toLowerCase().includes(query) ||
    order.table.toLowerCase().includes(query);
  return matchesFilter && matchesQuery;
}

function orderActionLabel(order) {
  if (order.type === "waiting") return "Terima pesanan";
  if (order.type === "process") return "Tandai siap";
  if (order.type === "ready") return "Tandai selesai";
  return "Pesanan selesai";
}

function renderOrderDetail(order) {
  if (!order) return "";
  return `
    <aside class="order-detail panel" aria-labelledby="order-detail-heading">
      <div class="panel__heading">
        <div>
          <p class="eyebrow">Detail pesanan</p>
          <h2 id="order-detail-heading">${order.id}</h2>
        </div>
        <button class="icon-button" type="button" data-order-close aria-label="Tutup detail pesanan">×</button>
      </div>
      <div class="order-detail__meta">
        <span>${order.table}</span>
        <span>${order.time}</span>
        <span class="status-pill status-pill--${order.type}">${order.status}</span>
      </div>
      <ul class="detail-items">
        ${order.items.map((item) => `
          <li>
            <span>${item.qty}x ${item.name}</span>
            <strong>${formatRupiah(item.qty * item.price)}</strong>
          </li>
        `).join("")}
      </ul>
      ${order.note ? `<p class="detail-note"><strong>Catatan:</strong> ${order.note}</p>` : ""}
      <div class="detail-total">
        <span>Total pesanan</span>
        <strong>${formatRupiah(order.total)}</strong>
      </div>
      <button class="action-button action-button--primary" type="button" data-order-action="${order.id}" ${order.type === "done" ? "disabled" : ""}>
        ${orderActionLabel(order)}
      </button>
    </aside>
  `;
}

function renderOrders() {
  const selected = OPERATIONAL_ORDERS.find((order) => order.id === orderManagerState.selectedId);
  const filtered = OPERATIONAL_ORDERS.filter(orderMatches);
  pageTitle.textContent = "Pesanan";
  document.querySelectorAll("[data-view]").forEach((item) => {
    const active = item.dataset.view === "orders";
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  viewRoot.innerHTML = `
    <section class="view orders-view" aria-labelledby="orders-heading">
      <div class="page-intro">
        <div>
          <p class="eyebrow">Manajemen operasional</p>
          <h2 id="orders-heading">Daftar Pesanan</h2>
          <p class="page-intro__text">Terima dan perbarui status pesanan dari meja pelanggan.</p>
        </div>
        <span class="simulation-badge">${filtered.length} pesanan tampil</span>
      </div>
      <div class="order-toolbar panel">
        <label class="search-field">
          <span class="search-field__label">Cari pesanan</span>
          <svg aria-hidden="true"><use href="#icon-receipt"/></svg>
          <input id="order-search" type="search" aria-label="Cari nomor pesanan atau meja" placeholder="Nomor pesanan atau meja" value="${orderManagerState.query}">
        </label>
        <div class="filter-row" role="group" aria-label="Filter status pesanan">
          ${ORDER_FILTERS.map((filter) => `
            <button class="filter-button ${orderManagerState.filter === filter.value ? "is-active" : ""}" type="button" data-order-filter="${filter.value}" aria-pressed="${orderManagerState.filter === filter.value}">
              ${filter.label}
            </button>
          `).join("")}
        </div>
      </div>
      <div class="orders-layout ${selected ? "has-detail" : ""}">
        <section class="panel order-list-panel" aria-label="Daftar pesanan">
          <div class="order-list">
            ${filtered.length ? filtered.map((order) => `
              <article class="order-row ${selected?.id === order.id ? "is-selected" : ""}">
                <button class="order-row__main" type="button" data-order-detail="${order.id}" aria-label="Buka detail ${order.id}">
                  <span class="order-row__number">${order.id}</span>
                  <span class="order-row__table">${order.table} · ${order.time}</span>
                  <span class="order-row__items">${order.items.reduce((sum, item) => sum + item.qty, 0)} item</span>
                  <strong class="order-row__total">${formatRupiah(order.total)}</strong>
                  <span class="status-pill status-pill--${order.type}">${order.status}</span>
                </button>
                <button class="action-button" type="button" data-order-action="${order.id}" ${order.type === "done" ? "disabled" : ""}>
                  ${orderActionLabel(order)}
                </button>
              </article>
            `).join("") : `
              <div class="empty-orders">
                <strong>Pesanan tidak ditemukan</strong>
                <span>Ubah kata kunci atau filter status.</span>
              </div>
            `}
          </div>
        </section>
        ${selected ? renderOrderDetail(selected) : ""}
      </div>
    </section>
  `;
}

function kitchenActionLabel(order) {
  if (order.type === "waiting") return "Mulai masak";
  if (order.type === "process") return "Selesai masak";
  return "Siap disajikan";
}

function renderKitchenCard(order) {
  return `
    <article class="kitchen-card">
      <div class="kitchen-card__head">
        <div>
          <span class="order-row__number">${order.id}</span>
          <p class="kitchen-card__table">${order.table} · ${order.time}</p>
        </div>
        <span class="wait-time ${order.wait >= 20 ? "wait-time--alert" : ""}">
          ${icon("clock")} ${order.wait} menit
        </span>
      </div>
      <ul class="kitchen-items">
        ${order.items.map((item) => `<li><strong>${item.qty}x</strong><span>${item.name}</span></li>`).join("")}
      </ul>
      ${order.note ? `<p class="kitchen-note"><strong>Catatan:</strong> ${order.note}</p>` : ""}
      <button class="action-button action-button--primary kitchen-action" type="button" data-kitchen-action="${order.id}">
        ${kitchenActionLabel(order)}
      </button>
    </article>
  `;
}

function renderKitchen() {
  pageTitle.textContent = "Antrean Dapur";
  document.querySelectorAll("[data-view]").forEach((item) => {
    const active = item.dataset.view === "kitchen";
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  viewRoot.innerHTML = `
    <section class="view kitchen-view" aria-labelledby="kitchen-heading">
      <div class="page-intro">
        <div>
          <p class="eyebrow">Operasional dapur</p>
          <h2 id="kitchen-heading">Antrean Dapur</h2>
          <p class="page-intro__text">Kerjakan pesanan berdasarkan waktu tunggu dan catatan pelanggan.</p>
        </div>
        <span class="simulation-badge">Data dummy</span>
      </div>
      <div class="kitchen-summary">
        <span>${OPERATIONAL_ORDERS.filter((order) => order.type !== "done").length} pesanan aktif</span>
        <span>Waktu tunggu terlama: ${Math.max(...OPERATIONAL_ORDERS.filter((order) => order.type !== "done").map((order) => order.wait))} menit</span>
      </div>
      <div class="kitchen-board">
        ${KITCHEN_GROUPS.map((group) => {
          const orders = OPERATIONAL_ORDERS.filter((order) => order.type === group.type);
          return `
            <section class="kitchen-column" aria-labelledby="kitchen-${group.type}">
              <header class="kitchen-column__head">
                <div>
                  <h3 id="kitchen-${group.type}">${group.title}</h3>
                  <p>${group.description}</p>
                </div>
                <span class="column-count">${orders.length}</span>
              </header>
              <div class="kitchen-column__body">
                ${orders.length ? orders.map(renderKitchenCard).join("") : `<p class="kitchen-empty">Tidak ada pesanan.</p>`}
              </div>
            </section>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function advanceKitchenOrder(order) {
  const next = {
    waiting: { status: "Sedang diproses", type: "process" },
    process: { status: "Siap disajikan", type: "ready" },
  }[order.type];
  if (!next) return;
  Object.assign(order, next);
  renderKitchen();
}

function paymentOrderTemplate(order) {
  const paid = order.paymentStatus === "paid";
  return `
    <button class="payment-order ${paymentState.selectedId === order.id ? "is-selected" : ""}" type="button" data-payment-select="${order.id}">
      <span>
        <strong>${order.id}</strong>
        <small>${order.table} · ${order.items.reduce((sum, item) => sum + item.qty, 0)} item</small>
      </span>
      <span class="payment-order__end">
        <strong>${formatRupiah(order.total)}</strong>
        <span class="payment-status payment-status--${paid ? "paid" : "unpaid"}">${paid ? "Sudah dibayar" : "Belum dibayar"}</span>
      </span>
    </button>
  `;
}

function paymentDetailTemplate(order) {
  if (!order) {
    return `
      <section class="panel payment-empty">
        <div class="placeholder-view__icon">${icon("wallet")}</div>
        <h2>Pilih pesanan</h2>
        <p>Pilih tagihan dari daftar untuk memproses pembayaran.</p>
      </section>
    `;
  }

  const paid = order.paymentStatus === "paid";
  const received = Number(paymentState.received) || 0;
  const change = Math.max(0, received - order.total);
  return `
    <section class="panel payment-detail" aria-labelledby="payment-detail-heading">
      <div class="panel__heading">
        <div>
          <p class="eyebrow">Detail tagihan</p>
          <h2 id="payment-detail-heading">${order.id}</h2>
        </div>
        <span class="payment-status payment-status--${paid ? "paid" : "unpaid"}">${paid ? "Sudah dibayar" : "Belum dibayar"}</span>
      </div>
      <div class="payment-meta">${order.table} · ${order.time}</div>
      <ul class="bill-items">
        ${order.items.map((item) => `
          <li>
            <span>${item.qty}x ${item.name}</span>
            <strong>${formatRupiah(item.qty * item.price)}</strong>
          </li>
        `).join("")}
      </ul>
      <div class="bill-total">
        <span>Total pembayaran</span>
        <strong>${formatRupiah(order.total)}</strong>
      </div>
      ${paid ? `
        <p class="paid-note">Pembayaran selesai dengan metode ${order.paymentMethod}.</p>
      ` : `
        <fieldset class="payment-methods">
          <legend>Metode pembayaran</legend>
          <label class="method-option ${paymentState.method === "cash" ? "is-selected" : ""}">
            <input type="radio" name="payment-method" value="cash" ${paymentState.method === "cash" ? "checked" : ""}>
            <span><strong>Tunai</strong><small>Hitung uang kembalian</small></span>
          </label>
          <label class="method-option ${paymentState.method === "qris" ? "is-selected" : ""}">
            <input type="radio" name="payment-method" value="qris" ${paymentState.method === "qris" ? "checked" : ""}>
            <span><strong>QRIS</strong><small>Simulasi pembayaran non-tunai</small></span>
          </label>
        </fieldset>
        ${paymentState.method === "cash" ? `
          <label class="cash-field" for="cash-received">
            <span>Nominal diterima</span>
            <input id="cash-received" inputmode="numeric" type="number" min="${order.total}" step="1000" placeholder="${order.total}" value="${paymentState.received}">
          </label>
          <div class="change-row">
            <span>Uang kembalian</span>
            <strong>${formatRupiah(change)}</strong>
          </div>
        ` : ""}
        ${paymentState.error ? `<p class="payment-error" role="alert">${paymentState.error}</p>` : ""}
        <button class="action-button action-button--primary payment-confirm" type="button" data-confirm-payment>
          Konfirmasi pembayaran
        </button>
      `}
    </section>
  `;
}

function renderPayments() {
  const selected = OPERATIONAL_ORDERS.find((order) => order.id === paymentState.selectedId);
  pageTitle.textContent = "Pembayaran";
  document.querySelectorAll("[data-view]").forEach((item) => {
    const active = item.dataset.view === "payments";
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  viewRoot.innerHTML = `
    <section class="view payments-view" aria-labelledby="payments-heading">
      <div class="page-intro">
        <div>
          <p class="eyebrow">Kasir</p>
          <h2 id="payments-heading">Kasir dan Pembayaran</h2>
          <p class="page-intro__text">Pilih pesanan, periksa tagihan, lalu konfirmasi pembayaran simulasi.</p>
        </div>
        <span class="simulation-badge">Data dummy</span>
      </div>
      <div class="payment-summary">
        <span><strong>${OPERATIONAL_ORDERS.filter((order) => order.paymentStatus === "unpaid").length}</strong> belum dibayar</span>
        <span><strong>${OPERATIONAL_ORDERS.filter((order) => order.paymentStatus === "paid").length}</strong> sudah dibayar</span>
      </div>
      <div class="payments-layout">
        <section class="panel payment-list" aria-labelledby="payment-list-heading">
          <div class="panel__heading">
            <div>
              <h2 id="payment-list-heading">Daftar tagihan</h2>
              <p>Pesanan yang perlu diproses kasir.</p>
            </div>
          </div>
          <div class="payment-order-list">
            ${OPERATIONAL_ORDERS.map(paymentOrderTemplate).join("")}
          </div>
        </section>
        ${paymentDetailTemplate(selected)}
      </div>
    </section>
  `;
}

function transactionMatches(order) {
  const query = historyState.query.trim().toLowerCase();
  const matchesQuery =
    !query ||
    order.transactionId.toLowerCase().includes(query) ||
    order.id.toLowerCase().includes(query) ||
    order.table.toLowerCase().includes(query);
  const matchesMethod = historyState.method === "all" || order.paymentMethod === historyState.method;
  const matchesStatus = historyState.status === "all" || order.paymentStatus === historyState.status;
  const matchesDate = historyState.date === "all" || historyState.date === "2026-11-28";
  return order.paymentStatus === "paid" && matchesQuery && matchesMethod && matchesStatus && matchesDate;
}

function transactionDetailTemplate(order) {
  if (!order) {
    return `
      <section class="panel transaction-empty">
        <div class="placeholder-view__icon">${icon("history")}</div>
        <h2>Pilih transaksi</h2>
        <p>Pilih transaksi dari daftar untuk melihat detail pembayaran.</p>
      </section>
    `;
  }

  return `
    <section class="panel transaction-detail" aria-labelledby="transaction-detail-heading">
      <div class="panel__heading">
        <div>
          <p class="eyebrow">Detail transaksi</p>
          <h2 id="transaction-detail-heading">${order.transactionId}</h2>
        </div>
        <button class="icon-button" type="button" data-transaction-close aria-label="Tutup detail transaksi">×</button>
      </div>
      <div class="transaction-meta">
        <span>${order.id}</span>
        <span>${order.table}</span>
        <span>28 November 2026 · ${order.time}</span>
      </div>
      <ul class="bill-items">
        ${order.items.map((item) => `
          <li>
            <span>${item.qty}x ${item.name}</span>
            <strong>${formatRupiah(item.qty * item.price)}</strong>
          </li>
        `).join("")}
      </ul>
      <div class="transaction-total">
        <span>Total</span>
        <strong>${formatRupiah(order.total)}</strong>
      </div>
      <div class="transaction-payment">
        <span>Metode pembayaran</span>
        <strong>${order.paymentMethod}</strong>
      </div>
      <p class="paid-note">Transaksi telah diselesaikan dalam mode simulasi.</p>
    </section>
  `;
}

function renderHistory() {
  const transactions = OPERATIONAL_ORDERS.filter(transactionMatches);
  const selected = OPERATIONAL_ORDERS.find((order) => order.transactionId === historyState.selectedId);
  const paidOrders = OPERATIONAL_ORDERS.filter((order) => order.paymentStatus === "paid");
  const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);
  pageTitle.textContent = "Riwayat Transaksi";
  document.querySelectorAll("[data-view]").forEach((item) => {
    const active = item.dataset.view === "history";
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  viewRoot.innerHTML = `
    <section class="view history-view" aria-labelledby="history-heading">
      <div class="page-intro">
        <div>
          <p class="eyebrow">Catatan kasir</p>
          <h2 id="history-heading">Riwayat Transaksi</h2>
          <p class="page-intro__text">Lihat transaksi yang sudah diselesaikan dan metode pembayarannya.</p>
        </div>
        <span class="simulation-badge">Data dummy</span>
      </div>
      <div class="transaction-summary">
        <div><span>Total transaksi</span><strong>${paidOrders.length}</strong></div>
        <div><span>Total pendapatan</span><strong>${formatRupiah(revenue)}</strong></div>
      </div>
      <div class="history-toolbar panel">
        <label class="search-field">
          <span class="search-field__label">Cari transaksi</span>
          <svg aria-hidden="true"><use href="#icon-history"/></svg>
          <input id="history-search" type="search" aria-label="Cari transaksi, pesanan, atau meja" placeholder="Nomor transaksi, pesanan, atau meja" value="${historyState.query}">
        </label>
        <div class="select-row">
          <label>Tanggal
            <select id="history-date">
              <option value="all" ${historyState.date === "all" ? "selected" : ""}>Semua tanggal</option>
              <option value="2026-11-28" ${historyState.date === "2026-11-28" ? "selected" : ""}>28 Nov 2026</option>
            </select>
          </label>
          <label>Metode
            <select id="history-method">
              <option value="all" ${historyState.method === "all" ? "selected" : ""}>Semua metode</option>
              <option value="Tunai" ${historyState.method === "Tunai" ? "selected" : ""}>Tunai</option>
              <option value="QRIS" ${historyState.method === "QRIS" ? "selected" : ""}>QRIS</option>
            </select>
          </label>
          <label>Status
            <select id="history-status">
              <option value="all" ${historyState.status === "all" ? "selected" : ""}>Semua status</option>
              <option value="paid" ${historyState.status === "paid" ? "selected" : ""}>Sudah dibayar</option>
            </select>
          </label>
        </div>
      </div>
      <div class="history-layout ${selected ? "has-detail" : ""}">
        <section class="panel transaction-list" aria-labelledby="transaction-list-heading">
          <div class="panel__heading">
            <div>
              <h2 id="transaction-list-heading">Transaksi selesai</h2>
              <p>${transactions.length} transaksi sesuai filter.</p>
            </div>
          </div>
          <div class="transaction-table-wrap">
            <table class="transactions-table">
              <thead>
                <tr><th>Transaksi</th><th>Pesanan</th><th>Meja</th><th>Waktu</th><th>Total</th><th>Metode</th></tr>
              </thead>
              <tbody>
                ${transactions.length ? transactions.map((order) => `
                  <tr class="${selected?.transactionId === order.transactionId ? "is-selected" : ""}">
                    <td><button type="button" class="transaction-link" data-transaction-detail="${order.transactionId}">${order.transactionId}</button></td>
                    <td>${order.id}</td>
                    <td>${order.table}</td>
                    <td>${order.time}</td>
                    <td>${formatRupiah(order.total)}</td>
                    <td><span class="payment-status payment-status--paid">${order.paymentMethod}</span></td>
                  </tr>
                `).join("") : `
                  <tr><td colspan="6"><div class="empty-transactions">Belum ada transaksi sesuai filter.</div></td></tr>
                `}
              </tbody>
            </table>
          </div>
        </section>
        ${selected ? transactionDetailTemplate(selected) : ""}
      </div>
    </section>
  `;
}

function advanceOrder(order) {
  const next = {
    waiting: { status: "Sedang diproses", type: "process" },
    process: { status: "Siap disajikan", type: "ready" },
    ready: { status: "Selesai", type: "done" },
  }[order.type];
  if (!next) return;
  Object.assign(order, next);
  orderManagerState.selectedId = order.id;
  renderOrders();
}

function renderView(view) {
  const meta = VIEW_META[view];
  pageTitle.textContent = meta.title;
  document.querySelectorAll("[data-view]").forEach((item) => {
    const active = item.dataset.view === view;
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  if (view === "dashboard") renderDashboard();
  else if (view === "orders") renderOrders();
  else if (view === "kitchen") renderKitchen();
  else if (view === "payments") renderPayments();
  else if (view === "history") renderHistory();
  else renderPlaceholder(view);
}

document.addEventListener("click", (event) => {
  const kitchenAction = event.target.closest("[data-kitchen-action]");
  if (kitchenAction) {
    const order = OPERATIONAL_ORDERS.find((item) => item.id === kitchenAction.dataset.kitchenAction);
    if (order) advanceKitchenOrder(order);
    return;
  }

  const paymentSelect = event.target.closest("[data-payment-select]");
  if (paymentSelect) {
    paymentState.selectedId = paymentSelect.dataset.paymentSelect;
    paymentState.error = "";
    paymentState.received = "";
    renderPayments();
    return;
  }

  if (event.target.closest("[data-confirm-payment]")) {
    const order = OPERATIONAL_ORDERS.find((item) => item.id === paymentState.selectedId);
    if (!order) return;
    const received = Number(paymentState.received) || 0;
    if (paymentState.method === "cash" && received < order.total) {
      paymentState.error = `Nominal belum cukup. Minimal ${formatRupiah(order.total)}.`;
      renderPayments();
      return;
    }
    order.paymentStatus = "paid";
    order.paymentMethod = paymentState.method === "cash" ? "Tunai" : "QRIS";
    order.transactionId = `TRX-${order.id.slice(3)}`;
    paymentState.error = "";
    renderPayments();
    return;
  }

  const transactionDetail = event.target.closest("[data-transaction-detail]");
  if (transactionDetail) {
    historyState.selectedId = transactionDetail.dataset.transactionDetail;
    renderHistory();
    return;
  }

  if (event.target.closest("[data-transaction-close]")) {
    historyState.selectedId = null;
    renderHistory();
    return;
  }

  const filter = event.target.closest("[data-order-filter]");
  if (filter) {
    orderManagerState.filter = filter.dataset.orderFilter;
    renderOrders();
    return;
  }

  const detail = event.target.closest("[data-order-detail]");
  if (detail) {
    orderManagerState.selectedId = detail.dataset.orderDetail;
    renderOrders();
    return;
  }

  if (event.target.closest("[data-order-close]")) {
    orderManagerState.selectedId = null;
    renderOrders();
    return;
  }

  const action = event.target.closest("[data-order-action]");
  if (action) {
    const order = OPERATIONAL_ORDERS.find((item) => item.id === action.dataset.orderAction);
    if (order) advanceOrder(order);
    return;
  }

  const trigger = event.target.closest("[data-view]");
  if (!trigger) return;
  renderView(trigger.dataset.view);
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "order-search") return;
  orderManagerState.query = event.target.value;
  renderOrders();
  document.getElementById("order-search")?.focus();
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "cash-received") return;
  paymentState.received = event.target.value;
  const order = OPERATIONAL_ORDERS.find((item) => item.id === paymentState.selectedId);
  if (!order) return;
  const detail = document.querySelector(".payment-detail");
  if (!detail) return;
  const change = Math.max(0, (Number(paymentState.received) || 0) - order.total);
  const changeValue = detail.querySelector(".change-row strong");
  if (changeValue) changeValue.textContent = formatRupiah(change);
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "history-search") return;
  historyState.query = event.target.value;
  renderHistory();
  document.getElementById("history-search")?.focus();
});

document.addEventListener("change", (event) => {
  if (event.target.id === "history-date") {
    historyState.date = event.target.value;
    renderHistory();
  }
  if (event.target.id === "history-method") {
    historyState.method = event.target.value;
    renderHistory();
  }
  if (event.target.id === "history-status") {
    historyState.status = event.target.value;
    renderHistory();
  }
});

document.addEventListener("change", (event) => {
  if (!event.target.matches("input[name='payment-method']")) return;
  paymentState.method = event.target.value;
  paymentState.error = "";
  renderPayments();
});

renderView("dashboard");
