const INSTAGRAM_DM = "https://ig.me/m/by_jocroche";

const PRODUCTS = [
  {
    id: 1,
    name: "Bolsa Hobo Branca com Fio Dourado",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 260,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio de Malha Branco com Fio Lurex Dourado",
    dimensions: "26cm largura x 22cm altura",
    leadTime: "Pronta entrega",
    image: "img/bolsa-branca-dourada-v5.svg",
    description: "Bolsa de mão modelo hobo estruturada com alça trançada, argola metálica prateada e entremeio em fio dourado."
  },
  {
    id: 2,
    name: "Bolsa Tote Marrom Café com Pingentes",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 275,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio Náutico Marrom Café",
    dimensions: "32cm largura x 28cm altura",
    leadTime: "Pronta entrega",
    image: "img/bolsa-marrom-pingentes-v5.svg",
    description: "Bolsa de ombro em ponto texturizado marrom café com fecho magnético e corrente decorativa com pingentes."
  },
  {
    id: 3,
    name: "Bolsa Mini Amarelo Manteiga com Corrente",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 260,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio de Malha Premium Amarelo Manteiga",
    dimensions: "24cm largura x 20cm altura",
    leadTime: "Pronta entrega",
    image: "img/bolsa-amarela-corrente-v5.svg",
    description: "Bolsa estruturada em tom amarelo pastel com alça de mão robusta e alça transversal em corrente dourada."
  },
  {
    id: 4,
    name: "Bolsa Rosa Chiclete com Pérolas e Pompom",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 259,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio de Malha Premium Rosa",
    dimensions: "27cm largura x 22cm altura",
    leadTime: "Pronta entrega",
    image: "img/bolsa-rosa-perolas-v5.svg",
    description: "Bolsa de mão em ponto baixo centrado rosa com alças duplas, detalhe em pérolas e chaveiro pompom branco."
  },
  {
    id: 5,
    name: "Bolsa Marrom com Pérolas",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 259,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio de Malha Marrom",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/bolsa-marrom-perolas-v4.svg",
    description: "Bolsa de mão marrom com alça trançada, argolas prateadas e pérolas aplicadas."
  },
  {
    id: 6,
    name: "Bolsa Preta com Corrente Prateada",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 260,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio Náutico Preto",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/bolsa-preta-corrente-v4.svg",
    description: "Bolsa de ombro preta com alça de crochê e corrente prateada decorativa."
  },
  {
    id: 7,
    name: "Bolsa Bege com Alça de Madeira",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 259.99,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio de Malha Bege",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/bolsa-bege-alca-madeira-v4.svg",
    description: "Bolsa de mão bege com alça rígida e tassel, feita à mão."
  },
  {
    id: 8,
    name: "Bolsa com Corrente Preta ou Branca",
    category: "bolsas",
    categoryLabel: "Bolsas & Acessórios",
    price: 150,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Fio de Malha",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/bolsa-corrente-preta-branca-v4.svg",
    description: "Bolsa de ombro com alça trançada e correntinha, nas cores preta e branca."
  },
  {
    id: 9,
    name: "Top Brasil",
    category: "moda",
    categoryLabel: "Moda",
    price: 189,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Linha de Algodão",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/top-brasil-v4.svg",
    description: "Top frente única nas cores do Brasil, com amarração no pescoço."
  },
  {
    id: 10,
    name: "Saia Listrada Brasil",
    category: "moda",
    categoryLabel: "Moda",
    price: 385,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Linha de Algodão",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/saia-listrada-brasil-v4.svg",
    description: "Saia de crochê listrada nas cores do Brasil, com franjas na barra."
  },
  {
    id: 11,
    name: "Conjunto Azul com Espelhos",
    category: "moda",
    categoryLabel: "Moda",
    price: 349.99,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Linha de Algodão Azul",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/conjunto-azul-espelhos-v4.svg",
    description: "Conjunto azul de crochê com aplicações de espelhos."
  },
  {
    id: 12,
    name: "Conjunto Laranja",
    category: "moda",
    categoryLabel: "Moda",
    price: 350,
    priceDisplay: "R$ XX,XX",
    status: "pronta-entrega",
    material: "Linha de Algodão Laranja",
    dimensions: "Sob consulta",
    leadTime: "Pronta entrega",
    image: "img/conjunto-laranja-v4.svg",
    description: "Conjunto laranja de crochê com top e saia de babado branco e mini bolsa."
  }
];

let cart = JSON.parse(localStorage.getItem("velle_cart")) || [];

function formatPrice(product) {
  if (product.price && product.price > 0) {
    return product.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  return product.priceDisplay || "R$ XX,XX";
}

function formatBRL(value) {
  if (!value || value <= 0) return "R$ XX,XX";
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function saveCart() {
  localStorage.setItem("velle_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  openCart();
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart();
}

function updateCartUI() {
  const badge = document.getElementById("cart-count");
  const list = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-subtotal");

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalValue = cart.reduce((acc, item) => acc + (item.price || 0) * item.qty, 0);

  if (badge) badge.textContent = totalCount;
  if (totalEl) totalEl.textContent = formatBRL(totalValue);

  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `<p style="color: var(--text-muted); text-align: center; margin-top: 2rem;">Sua sacola está vazia.</p>`;
    return;
  }

  list.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p style="font-size: 0.85rem; color: var(--text-muted);">${formatPrice(item)}</p>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

function openCart() {
  document.getElementById("cart-drawer")?.classList.add("open");
  document.getElementById("overlay-backdrop")?.classList.add("active");
}

function closeAllModals() {
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("product-modal")?.classList.remove("open");
  document.getElementById("overlay-backdrop")?.classList.remove("active");
}

function checkoutInstagram() {
  if (cart.length === 0) {
    alert("Adicione pelo menos uma peça à sacola antes de finalizar.");
    return;
  }
  let message = "Olá, Jô! Gostaria de finalizar meu pedido na *Vellé by JÓCROCHÉ*:\n\n";
  cart.forEach((item) => {
    const unitLabel = item.price > 0 ? formatBRL(item.price * item.qty) : item.priceDisplay;
    message += `• ${item.qty}x ${item.name} (${unitLabel})\n`;
  });
  const total = cart.reduce((acc, item) => acc + (item.price || 0) * item.qty, 0);
  if (total > 0) {
    message += `\n*Total estimado:* ${formatBRL(total)}`;
  }
  message += `\nAguardo informações sobre frete e pagamento.`;

  enviarPedidoInstagram(message);
}

function enviarPedidoInstagram(message) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(message).catch(() => {});
  }
  alert("Seu pedido foi copiado! Vamos abrir a DM do Instagram da Jô (@by_jocroche): é só colar a mensagem e enviar.");
  window.open(INSTAGRAM_DM, "_blank");
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  const modal = document.getElementById("product-modal");
  const content = document.getElementById("modal-content");
  if (!p || !modal || !content) return;

  content.innerHTML = `
    <div class="modal-grid">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="modal-details">
        <button class="modal-close" onclick="closeAllModals()" aria-label="Fechar">&times;</button>
        <span class="eyebrow">${p.categoryLabel}</span>
        <h2 style="font-family: var(--font-serif); font-size: 1.9rem; margin-bottom: 0.4rem;">${p.name}</h2>
        <p style="font-size: 1.15rem; font-weight: 600; margin-bottom: 1rem;">${formatPrice(p)}</p>
        <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.2rem;">${p.description}</p>
        <ul style="list-style: none; font-size: 0.84rem; margin-bottom: 1.6rem; color: var(--text-charcoal);">
          <li style="margin-bottom: 0.35rem;"><strong>Fio:</strong> ${p.material}</li>
          <li style="margin-bottom: 0.35rem;"><strong>Medidas:</strong> ${p.dimensions}</li>
          <li><strong>Disponibilidade:</strong> ${p.leadTime}</li>
        </ul>
        <button class="btn btn-gold" style="width: 100%;" onclick="addToCart(${p.id}); closeAllModals(); openCart();">
          Adicionar à Sacola
        </button>
      </div>
    </div>
  `;
  modal.classList.add("open");
  document.getElementById("overlay-backdrop")?.classList.add("active");
}

function createProductCardHTML(p) {
  const isReady = p.status === "pronta-entrega";
  return `
    <article class="product-card">
      <div class="product-thumb" onclick="openProductModal(${p.id})">
        <span class="product-badge ${isReady ? "" : "encomenda"}">
          ${isReady ? "Pronta Entrega" : "Sob Encomenda"}
        </span>
        <img src="${p.image}" alt="${p.name}" loading="lazy">
      </div>
      <span class="product-cat">${p.categoryLabel}</span>
      <h3 class="product-title" onclick="openProductModal(${p.id})">${p.name}</h3>
      <p class="product-price">${formatPrice(p)}</p>
      <div class="product-actions">
        <button class="btn btn-outline" onclick="openProductModal(${p.id})">Ver Peça</button>
        <button class="btn btn-gold" onclick="addToCart(${p.id})">Comprar</button>
      </div>
    </article>
  `;
}

function renderFeaturedProducts() {
  const grid = document.getElementById("featured-products-grid");
  if (!grid) return;
  grid.innerHTML = PRODUCTS.slice(0, 4).map(createProductCardHTML).join("");
}

function initCatalogPage() {
  const grid = document.getElementById("catalog-products-grid");
  if (!grid) return;

  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get("cat") || "todos";
  let statusFilter = "todos";
  let searchQuery = "";

  const filterButtons = document.querySelectorAll(".filter-btn");
  const statusSelect = document.getElementById("status-filter");
  const searchInput = document.getElementById("search-filter");

  function render() {
    const filtered = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === "todos" || p.category === activeCategory;
      const matchStatus = statusFilter === "todos" || p.status === statusFilter;
      const matchSearch =
        p.name.toLowerCase().includes(searchQuery) ||
        p.material.toLowerCase().includes(searchQuery);
      return matchCat && matchStatus && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem 0;">Nenhuma peça encontrada com esses filtros.</p>`;
      return;
    }
    grid.innerHTML = filtered.map(createProductCardHTML).join("");
  }

  filterButtons.forEach((btn) => {
    if (btn.dataset.cat === activeCategory) btn.classList.add("active");
    else btn.classList.remove("active");

    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.cat;
      render();
    });
  });

  statusSelect?.addEventListener("change", (e) => {
    statusFilter = e.target.value;
    render();
  });

  searchInput?.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    render();
  });

  render();
}

function initCustomOrderPage() {
  const form = document.getElementById("custom-order-form");
  if (!form) return;

  let selectedColor = "Branco com Dourado";
  const swatches = document.querySelectorAll(".swatch-btn");

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      swatches.forEach((s) => s.classList.remove("selected"));
      btn.classList.add("selected");
      selectedColor = btn.dataset.color;
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("client-name").value;
    const category = document.getElementById("order-category").value;
    const size = document.getElementById("order-size").value;
    const notes = document.getElementById("order-notes").value;

    const msg =
      `Olá, Jô! Gostaria de solicitar um orçamento *Sob Encomenda* na *Vellé by JÓCROCHÉ*:\n\n` +
      `• *Cliente:* ${name}\n` +
      `• *Categoria:* ${category}\n` +
      `• *Cor/Paleta:* ${selectedColor}\n` +
      `• *Medidas/Tamanho:* ${size || "A definir"}\n` +
      `• *Detalhes/Referência:* ${notes}`;

    enviarPedidoInstagram(msg);
  });
}

function initAccordions() {
  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      item.classList.toggle("open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
  renderFeaturedProducts();
  initCatalogPage();
  initCustomOrderPage();
  initAccordions();

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("main-nav");
  mobileBtn?.addEventListener("click", () => nav?.classList.toggle("open"));
});