/* ============================================
   LIDL CHILE — CENTRO DE CONTROL OPERACIONAL
   Dashboard Logic + Chart.js Integration
   ============================================ */

// ---- Chart.js global config ----

if (typeof Chart !== "undefined") {
  Chart.defaults.color = "#94a3b8";
  Chart.defaults.borderColor = "rgba(148, 163, 184, 0.08)";
  Chart.defaults.font.family = "'IBM Plex Sans', system-ui, sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.pointStyle = "circle";
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.plugins.tooltip.backgroundColor = "rgba(15, 23, 42, 0.9)";
  Chart.defaults.plugins.tooltip.titleFont = { weight: "600" };
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.plugins.tooltip.borderColor = "rgba(148, 163, 184, 0.12)";
  Chart.defaults.plugins.tooltip.borderWidth = 1;
}

const chartInstances = {};

function createChart(canvasId, config) {
  if (chartInstances[canvasId]) {
    chartInstances[canvasId].destroy();
  }
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof Chart === "undefined") return null;
  chartInstances[canvasId] = new Chart(canvas.getContext("2d"), config);
  return chartInstances[canvasId];
}

const chartColors = [
  { bg: "rgba(96, 165, 250, 0.18)", border: "#60a5fa" },
  { bg: "rgba(251, 191, 36, 0.18)", border: "#fbbf24" },
  { bg: "rgba(248, 113, 113, 0.18)", border: "#f87171" },
  { bg: "rgba(52, 211, 153, 0.18)", border: "#34d399" },
  { bg: "rgba(34, 211, 238, 0.18)", border: "#22d3ee" },
  { bg: "rgba(167, 139, 250, 0.18)", border: "#a78bfa" },
];

function scaleDefaults(opts) {
  return {
    grid: { color: "rgba(148, 163, 184, 0.06)" },
    ticks: { color: "#94a3b8" },
    ...opts,
  };
}

// ---- Core state & config ----

const departments = {
  ventas: ["ventas_onedrive", "ventas_drive"],
  proveedores: ["proveedores_onedrive", "proveedores_drive"],
  marketing: ["marketing_onedrive", "marketing_drive"],
};

const linkFields = {
  ventas_onedrive: "cloudLinks.ventas.onedrive",
  ventas_drive: "cloudLinks.ventas.drive",
  proveedores_onedrive: "cloudLinks.proveedores.onedrive",
  proveedores_drive: "cloudLinks.proveedores.drive",
  marketing_onedrive: "cloudLinks.marketing.onedrive",
  marketing_drive: "cloudLinks.marketing.drive",
};

const providerKeys = ["lacteos", "aves", "vacunos", "vegetales"];

const defaultConfig = {
  cloudLinks: {
    ventas: { onedrive: "", drive: "" },
    proveedores: { onedrive: "", drive: "" },
    marketing: { onedrive: "", drive: "" },
  },
  apis: {
    providers: { baseUrl: "", token: "" },
    sales: { baseUrl: "", token: "" },
    stock: { baseUrl: "", token: "" },
  },
};

let fileConfig = {};
let appConfig = cloneConfig(defaultConfig);
let configNotice = "";

// ---- DOM references ----

const loadProvidersButton = document.getElementById("loadProviders");
const providerGrid = document.getElementById("providerGrid");
const providerStats = document.getElementById("providerStats");

const configStatus = document.getElementById("configStatus");

const salesForm = document.getElementById("salesForm");
const salesMode = document.getElementById("salesMode");
const salesHour = document.getElementById("salesHour");
const salesResult = document.getElementById("salesResult");

const stockForm = document.getElementById("stockForm");
const stockView = document.getElementById("stockView");
const stockDetail = document.getElementById("stockDetail");
const stockBranch = document.getElementById("stockBranch");
const stockCategory = document.getElementById("stockCategory");
const stockStats = document.getElementById("stockStats");
const stockResult = document.getElementById("stockResult");

// ---- Configuration management ----

function cloneConfig(value) {
  return JSON.parse(JSON.stringify(value));
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function mergeConfig(...configs) {
  const result = cloneConfig(defaultConfig);

  configs.forEach((config) => {
    mergeInto(result, config);
  });

  return result;
}

function mergeInto(target, source) {
  if (!isPlainObject(source)) return target;

  Object.entries(source).forEach(([key, value]) => {
    if (isPlainObject(value)) {
      target[key] = mergeInto(isPlainObject(target[key]) ? target[key] : {}, value);
      return;
    }

    if (value !== undefined && value !== null && value !== "") {
      target[key] = value;
    }
  });

  return target;
}

function getConfigValue(path, source = appConfig) {
  return path.split(".").reduce((current, key) => current?.[key], source) || "";
}

async function loadFileConfig() {
  try {
    const response = await fetch("config.json", { cache: "no-store" });
    if (!response.ok) return {};
    return await response.json();
  } catch (error) {
    configNotice = "No se pudo leer config.json.";
    return {};
  }
}

function applyConfig(nextConfig) {
  appConfig = mergeConfig(nextConfig);
  renderConfigStatus();
  renderLinks();
  updateActionAvailability();
}

function countReadyCloudLinks() {
  return Object.keys(linkFields).filter((key) => Boolean(getConfigValue(linkFields[key]))).length;
}

function isApiReady(service) {
  const config = appConfig.apis?.[service] || {};
  return Boolean(config.baseUrl && config.token);
}

function countReadyApis() {
  return ["providers", "sales", "stock"].filter(isApiReady).length;
}

function getConfigOriginLabel() {
  const hasFile = Object.keys(fileConfig).length > 0;

  if (hasFile) return "config.json";
  return "pendiente";
}

function renderConfigStatus() {
  const readyApis = countReadyApis();
  const readyLinks = countReadyCloudLinks();

  configStatus.innerHTML = `
    <article>
      <span>APIs</span>
      <strong>${readyApis}/3 servicios</strong>
      <p>${readyApis === 3 ? "Listas para consulta" : "Falta configuracion"}</p>
    </article>
    <article>
      <span>Nube documental</span>
      <strong>${readyLinks}/6 enlaces</strong>
      <p>${readyLinks === 6 ? "Repositorio completo" : "Configuracion parcial"}</p>
    </article>
    <article>
      <span>Origen</span>
      <strong>${getConfigOriginLabel()}</strong>
      <p>${configNotice || "Configuracion externa cargada"}</p>
    </article>
  `;
}

function updateActionAvailability() {
  loadProvidersButton.disabled = !isApiReady("providers");
  salesForm.querySelector("button[type='submit']").disabled = !isApiReady("sales");
  stockForm.querySelector("button[type='submit']").disabled = !isApiReady("stock");
}

function getDepartmentStatus(department) {
  const [onedrive, drive] = departments[department];
  const hasOnedrive = Boolean(getConfigValue(linkFields[onedrive]));
  const hasDrive = Boolean(getConfigValue(linkFields[drive]));

  if (hasOnedrive && hasDrive) {
    return "OneDrive y Google Drive configurados.";
  }

  if (hasOnedrive || hasDrive) {
    return "Configuracion parcial: falta una de las nubes.";
  }

  return "Enlaces SaaS pendientes de configuracion.";
}

function renderLinks() {
  document.querySelectorAll("[data-link]").forEach((anchor) => {
    const key = anchor.dataset.link;
    const url = getConfigValue(linkFields[key]);
    const isActive = Boolean(url);

    anchor.href = isActive ? url : "#";
    anchor.target = isActive ? "_blank" : "";
    anchor.rel = isActive ? "noreferrer noopener" : "";
    anchor.classList.toggle("is-disabled", !isActive);
    anchor.title = isActive ? "Abrir enlace compartido" : "Enlace pendiente de configuracion";
  });

  Object.keys(departments).forEach((department) => {
    const status = document.querySelector(`[data-status="${department}"]`);
    if (status) {
      status.textContent = getDepartmentStatus(department);
    }
  });
}

// ---- Formatting helpers ----

function formatNumber(value) {
  return new Intl.NumberFormat("es-CL").format(Number(value) || 0);
}

function formatCurrency(value) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function statusClass(level) {
  if (level === "ok") return "status-ok";
  if (level === "warn") return "status-warn";
  return "status-bad";
}

function stockStateClass(state) {
  const normalized = String(state || "").toLowerCase();

  if (normalized.includes("optimo") || normalized.includes("óptimo") || normalized.includes("normal")) {
    return "ok";
  }

  if (normalized.includes("bajo")) {
    return "warn";
  }

  return "bad";
}

function buildBadge(label, level) {
  return `<span class="${statusClass(level)}">${label}</span>`;
}

function formatCellValue(value) {
  if (Array.isArray(value)) {
    return value.join(", ");
  }

  if (value === null || value === undefined || value === "") {
    return "-";
  }

  return String(value);
}

// ---- API fetch ----

async function fetchJson(url, token) {
  if (!url || !token) {
    throw new Error("Configura la API antes de consultar.");
  }

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok || data.error === true) {
    throw new Error(data.mensaje || `Error HTTP ${response.status}`);
  }

  return data;
}

function buildServiceUrl(service, params) {
  const baseUrl = appConfig.apis?.[service]?.baseUrl;

  if (!baseUrl) {
    throw new Error("Configura la URL del servicio antes de consultar.");
  }

  const url = new URL(baseUrl, window.location.href);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, value);
    }
  });

  return url.toString();
}

// ---- Table builder ----

function buildTable(headers, rows) {
  const head = headers.map((header) => `<th>${header}</th>`).join("");
  const body = rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
    .join("");

  return `
    <div class="table-wrap">
      <table>
        <thead><tr>${head}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
}

// ---- Provider section ----

function getProviderTotalStock(data) {
  return data.datos.productos.reduce((sum, product) => sum + Number(product.stock_disponible || 0), 0);
}

function renderProviderChart(cards) {
  const container = document.getElementById("providerChartWrap");
  if (!container) return;
  container.classList.remove("hidden");

  const labels = cards.map((c) => c.data.proveedor);
  const stocks = cards.map((c) => getProviderTotalStock(c.data));

  createChart("providerChart", {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Stock total disponible",
          data: stocks,
          backgroundColor: chartColors.map((c) => c.bg),
          borderColor: chartColors.map((c) => c.border),
          borderWidth: 2,
          borderRadius: 6,
          barPercentage: 0.55,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: "y",
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: "Stock disponible por proveedor (unidades)",
          color: "#e2e8f0",
          font: { size: 13, weight: "600" },
          padding: { bottom: 16 },
        },
      },
      scales: {
        x: scaleDefaults(),
        y: scaleDefaults({ grid: { display: false }, ticks: { color: "#e2e8f0", font: { weight: "500" } } }),
      },
    },
  });
}

function renderProviderStats(cards) {
  if (!cards.length) {
    return;
  }

  const totals = cards.map((item) => ({
    provider: item.data.proveedor,
    totalStock: getProviderTotalStock(item.data),
  }));

  const topProvider = [...totals].sort((a, b) => b.totalStock - a.totalStock)[0];
  const totalProducts = cards.reduce((sum, c) => sum + c.data.datos.productos.length, 0);

  providerStats.innerHTML = `
    <article>
      <span>Estado proveedores</span>
      <strong>${cards.length} de 4 cargados</strong>
    </article>
    <article>
      <span>Mayor stock</span>
      <strong>${topProvider.provider} · ${formatNumber(topProvider.totalStock)}</strong>
    </article>
    <article>
      <span>Productos totales</span>
      <strong>${formatNumber(totalProducts)} items en catalogo</strong>
    </article>
  `;
}

function renderProviders(cards) {
  providerGrid.innerHTML = cards
    .map(({ key, data }) => {
      const productKeys = Array.from(new Set(data.datos.productos.flatMap((product) => Object.keys(product))));
      const headers = productKeys.map((value) => value.replaceAll("_", " "));
      const rows = data.datos.productos.map((product) => productKeys.map((field) => formatCellValue(product[field])));

      return `
        <article class="provider-card" data-provider="${key}">
          <h3>${data.proveedor}</h3>
          <p class="provider-meta">
            <strong>${data.datos.razon_social}</strong><br>
            Region: ${data.datos.region}<br>
            Contacto: ${data.datos.contacto}<br>
            Fecha: ${data.fecha_consulta} · ${data.dia_semana}
          </p>
          ${buildTable(headers, rows)}
        </article>
      `;
    })
    .join("");
}

async function loadProviders() {
  providerGrid.innerHTML = '<article class="provider-card"><h3>Cargando proveedores...</h3><p class="provider-meta">Consultando las 4 APIs de proveedores.</p></article>';

  const cards = await Promise.all(
    providerKeys.map(async (key) => ({
      key,
      data: await fetchJson(buildServiceUrl("providers", { proveedor: key }), appConfig.apis.providers.token),
    }))
  );

  renderProviderStats(cards);
  renderProviders(cards);
  renderProviderChart(cards);
  return cards;
}

// ---- Sales section ----

function buildSalesUrl(sucursal, modo, hora) {
  const params = { sucursal };

  if (modo === "hora") {
    params.hora = hora;
  }

  if (modo === "resumen") {
    params.resumen = "1";
  }

  return buildServiceUrl("sales", params);
}

function renderSalesSummaryAll(data) {
  const cards = data.sucursales
    .map(
      (branch) => `
        <article>
          <span>${branch.sucursal}</span>
          <strong>${formatCurrency(branch.total_venta_clp)}</strong>
          <p>Transacciones: ${formatNumber(branch.total_transacciones)} · Ticket promedio: ${formatCurrency(branch.ticket_promedio)}</p>
        </article>
      `
    )
    .join("");

  const rows = data.sucursales.map((branch) => [
    branch.sucursal,
    branch.comuna,
    formatNumber(branch.total_transacciones),
    formatCurrency(branch.total_venta_clp),
    formatCurrency(branch.ticket_promedio),
    branch.estado_tienda,
  ]);

  salesResult.innerHTML = `
    <h3>${data.consulta}</h3>
    <p>${data.fecha} · ${data.dia_semana}</p>
    <div class="sales-summary-cards">${cards}</div>
    <div class="chart-container chart-container--sm chart-container--inline"><canvas id="salesBranchChart"></canvas></div>
    ${buildTable(["Sucursal", "Comuna", "Transacciones", "Venta total", "Ticket promedio", "Estado"], rows)}
  `;

  renderSalesBranchChart(data);
}

function renderSalesBranchChart(data) {
  if (!data.sucursales) return;

  const labels = data.sucursales.map((b) => b.sucursal);
  const ventas = data.sucursales.map((b) => Number(b.total_venta_clp));
  const transacciones = data.sucursales.map((b) => Number(b.total_transacciones));

  createChart("salesBranchChart", {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Venta total (CLP)",
          data: ventas,
          backgroundColor: chartColors[0].bg,
          borderColor: chartColors[0].border,
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: "y",
        },
        {
          label: "Transacciones",
          data: transacciones,
          backgroundColor: chartColors[1].bg,
          borderColor: chartColors[1].border,
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: "y1",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#e2e8f0" } },
      },
      scales: {
        y: scaleDefaults({
          position: "left",
          title: { display: true, text: "Venta CLP", color: "#64748b", font: { size: 11 } },
        }),
        y1: scaleDefaults({
          position: "right",
          grid: { drawOnChartArea: false },
          title: { display: true, text: "Transacciones", color: "#64748b", font: { size: 11 } },
        }),
        x: scaleDefaults({ grid: { display: false } }),
      },
    },
  });
}

function renderSalesSingle(data) {
  const topProducts = (data.resumen_hora?.top3_productos || data.top5_productos_dia || []).map(
    (product) => `<li>${product.nombre}: ${formatNumber(product.unidades)} uds · ${formatCurrency(product.total_clp)}</li>`
  );

  const transactionRows = (data.transacciones || []).slice(0, 8).map((transaction) => [
    transaction.boleta,
    transaction.hora,
    formatNumber(transaction.n_items),
    formatCurrency(transaction.total_clp),
    transaction.items.map((item) => `${item.producto} (${item.proveedor}) x${item.cantidad}`).join("<br>"),
  ]);

  const hasHourlySummary = Boolean(data.resumen_hora);
  const summary = hasHourlySummary
    ? `
      <div class="sales-summary-cards">
        <article>
          <span>Transacciones</span>
          <strong>${formatNumber(data.resumen_hora.transacciones)}</strong>
        </article>
        <article>
          <span>Venta hora</span>
          <strong>${formatCurrency(data.resumen_hora.total_venta_clp)}</strong>
        </article>
        <article>
          <span>Ticket promedio</span>
          <strong>${formatCurrency(data.resumen_hora.ticket_promedio)}</strong>
        </article>
      </div>
    `
    : `
      <div class="sales-summary-cards">
        <article>
          <span>Transacciones acumuladas</span>
          <strong>${formatNumber(data.resumen_acumulado?.total_transacciones || data.total_transacciones || 0)}</strong>
        </article>
        <article>
          <span>Venta acumulada</span>
          <strong>${formatCurrency(data.resumen_acumulado?.total_venta_clp || data.total_venta_clp || 0)}</strong>
        </article>
        <article>
          <span>Ticket promedio</span>
          <strong>${formatCurrency(data.resumen_acumulado?.ticket_promedio || data.ticket_promedio || 0)}</strong>
        </article>
      </div>
    `;

  const hourlyRows = (data.detalle_por_hora || []).map((entry) => [
    entry.hora,
    formatNumber(entry.transacciones),
    formatCurrency(entry.total_clp),
    formatCurrency(entry.ticket_prom),
  ]);

  salesResult.innerHTML = `
    <h3>${data.sucursal}</h3>
    <p>${data.comuna} · ${data.fecha} · ${data.dia_semana}${data.hora_bloque ? ` · ${data.hora_bloque}` : ""}</p>
    ${summary}
    ${topProducts.length ? `<h4>Top productos</h4><ul class="bullet-list">${topProducts.join("")}</ul>` : ""}
    ${hourlyRows.length ? `<h4>Detalle por hora</h4>${buildTable(["Hora", "Transacciones", "Venta", "Ticket promedio"], hourlyRows)}` : ""}
    ${transactionRows.length ? `<h4>Transacciones</h4>${buildTable(["Boleta", "Hora", "Items", "Total", "Detalle"], transactionRows)}` : ""}
  `;
}

async function loadSales(sucursal, modo, hora) {
  salesResult.innerHTML = '<p class="empty-state">Consultando ventas...</p>';
  const url = buildSalesUrl(sucursal, modo, hora);
  const data = await fetchJson(url, appConfig.apis.sales.token);

  if (Array.isArray(data.sucursales)) {
    renderSalesSummaryAll(data);
  } else {
    renderSalesSingle(data);
  }

  return data;
}

// ---- Stock section ----

function buildStockUrl(view, detail, sucursal, categoria) {
  const params = { vista: view };

  if (view === "cd") {
    if (detail === "resumen") {
      params.resumen = "dia";
    } else if (detail === "operaciones") {
      params.operaciones = "1";
    } else if (detail.startsWith("turno_")) {
      params.turno = detail.split("_")[1];
    }
  }

  if (view === "local") {
    params.sucursal = sucursal;

    if (categoria) {
      params.categoria = categoria;
    }
  }

  if (view === "despachos") {
    params.sucursal = sucursal;
  }

  return buildServiceUrl("stock", params);
}

function updateStockControls() {
  const view = stockView.value;
  const isCd = view === "cd";
  const isLocal = view === "local";
  const isDispatch = view === "despachos";

  stockDetail.disabled = !isCd;
  stockBranch.disabled = isCd;
  stockCategory.disabled = !isLocal;

  if (isCd) {
    stockBranch.value = "todas";
    stockCategory.value = "";
  }

  if (isDispatch) {
    stockCategory.value = "";
  }
}

function renderStockStatsCards(first, second, third) {
  stockStats.innerHTML = `
    <article>
      <span>Estado stock</span>
      <strong>${first}</strong>
    </article>
    <article>
      <span>Centro logistico</span>
      <strong>${second}</strong>
    </article>
    <article>
      <span>Trazabilidad</span>
      <strong>${third}</strong>
    </article>
  `;
}

function renderStockCdState(data) {
  const shift = data.turno_activo || data.turno;
  const manager = data.encargado_turno || data.encargado;
  const rows = (data.turnos_del_dia || []).map((entry) => [entry.turno, entry.nombre, entry.horario, entry.encargado]);

  renderStockStatsCards(
    `${shift.nombre} activo`,
    manager?.nombre || "Sin encargado",
    data.operacion || "CD operativo"
  );

  stockResult.innerHTML = `
    <h3>${data.cd}</h3>
    <p>${data.direccion || "Centro logistico"} · ${data.fecha} · ${data.dia_semana}</p>
    <div class="sales-summary-cards">
      <article>
        <span>Turno</span>
        <strong>${shift.nombre}</strong>
        <p>${shift.inicio} - ${shift.fin}</p>
      </article>
      <article>
        <span>Encargado</span>
        <strong>${manager?.nombre || "-"}</strong>
        <p>${manager?.rut || "Sin RUT"}</p>
      </article>
      <article>
        <span>Foco</span>
        <strong>${shift.foco || "Operacion del turno"}</strong>
        <p>${data.hora_actual || data.nota || "Estado consultado"}</p>
      </article>
    </div>
    ${rows.length ? `<h4>Turnos del dia</h4>${buildTable(["Turno", "Nombre", "Horario", "Encargado"], rows)}` : ""}
  `;
}

function renderStockCdSummary(data) {
  const rows = (data.inventario || []).map((item) => [
    item.producto,
    item.categoria,
    formatNumber(item.stock_actual),
    item.porcentaje_cap,
    buildBadge(item.estado, stockStateClass(item.estado)),
    formatNumber(item.despachado_hoy),
    formatCurrency(item.valor_inventario_clp),
  ]);

  renderStockStatsCards(
    `${formatNumber(data.resumen_inventario.productos_en_alerta)} alertas`,
    formatCurrency(data.resumen_inventario.valor_total_inventario_clp),
    `${formatNumber(data.personal_cd.total)} personas en turno`
  );

  stockResult.innerHTML = `
    <h3>${data.cd}</h3>
    <p>${data.fecha} · ${data.dia_semana} · ${data.hora_consulta}</p>
    <div class="sales-summary-cards">
      <article>
        <span>Turno activo</span>
        <strong>${data.turno_activo.nombre}</strong>
        <p>${data.turno_activo.foco}</p>
      </article>
      <article>
        <span>Inventario total</span>
        <strong>${formatCurrency(data.resumen_inventario.valor_total_inventario_clp)}</strong>
        <p>${formatNumber(data.resumen_inventario.total_productos_distintos)} productos distintos</p>
      </article>
      <article>
        <span>Alertas</span>
        <strong>${formatNumber(data.resumen_inventario.productos_en_alerta)}</strong>
        <p>Productos bajo seguimiento automatico</p>
      </article>
    </div>
    <div class="chart-container chart-container--sm chart-container--inline"><canvas id="stockCdChart"></canvas></div>
    <h4>Inventario del CD</h4>
    ${buildTable(["Producto", "Categoria", "Stock", "% capacidad", "Estado", "Despachado hoy", "Valor inventario"], rows)}
  `;

  renderStockCdChart(data);
}

function renderStockCdChart(data) {
  const inv = data.inventario || [];
  if (!inv.length) return;

  const labels = inv.map((i) => i.producto);
  const stocks = inv.map((i) => Number(i.stock_actual || 0));
  const dispatched = inv.map((i) => Number(i.despachado_hoy || 0));

  createChart("stockCdChart", {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Stock actual",
          data: stocks,
          backgroundColor: chartColors[0].bg,
          borderColor: chartColors[0].border,
          borderWidth: 2,
          borderRadius: 4,
        },
        {
          label: "Despachado hoy",
          data: dispatched,
          backgroundColor: chartColors[1].bg,
          borderColor: chartColors[1].border,
          borderWidth: 2,
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#e2e8f0" } },
        title: {
          display: true,
          text: "Stock vs despachado por producto (CD)",
          color: "#e2e8f0",
          font: { size: 13, weight: "600" },
          padding: { bottom: 12 },
        },
      },
      scales: {
        x: scaleDefaults({ grid: { display: false }, ticks: { maxRotation: 45, font: { size: 10 } } }),
        y: scaleDefaults(),
      },
    },
  });
}

function renderStockCdOperations(data) {
  const rows = (data.operaciones || []).map((operation) => [
    operation.hora,
    operation.tipo,
    operation.producto,
    operation.categoria,
    `${formatNumber(operation.cantidad)} ${operation.unidad}`,
    operation.destino || operation.proveedor || "Interna",
    operation.guia_despacho || operation.numero_oc || operation.id_operacion,
  ]);

  renderStockStatsCards(
    `${formatNumber(data.total_operaciones)} operaciones`,
    data.turno.nombre,
    data.encargado.nombre
  );

  stockResult.innerHTML = `
    <h3>${data.cd}</h3>
    <p>${data.fecha} · ${data.dia_semana} · ${data.turno.nombre}</p>
    <h4>Operaciones del turno actual</h4>
    ${buildTable(["Hora", "Tipo", "Producto", "Categoria", "Cantidad", "Destino / proveedor", "Traza"], rows)}
  `;
}

function renderStockLocalAll(data) {
  const rows = data.sucursales.map((branch) => [
    branch.sucursal,
    formatCurrency(branch.resumen_inventario.valor_total_inv_clp),
    formatNumber(branch.resumen_inventario.total_items_distintos),
    formatNumber(branch.resumen_inventario.alertas_reposicion),
    branch.estado_tienda,
  ]);

  const cards = data.sucursales
    .map(
      (branch) => `
        <article>
          <span>${branch.sucursal}</span>
          <strong>${formatCurrency(branch.resumen_inventario.valor_total_inv_clp)}</strong>
          <p>Alertas: ${formatNumber(branch.resumen_inventario.alertas_reposicion)} · Items: ${formatNumber(branch.resumen_inventario.total_items_distintos)}</p>
        </article>
      `
    )
    .join("");

  const topBranch = [...data.sucursales].sort(
    (a, b) => b.resumen_inventario.valor_total_inv_clp - a.resumen_inventario.valor_total_inv_clp
  )[0];

  renderStockStatsCards(
    `${data.sucursales.length} sucursales`,
    topBranch.sucursal,
    `Capital: ${formatCurrency(topBranch.resumen_inventario.valor_total_inv_clp)}`
  );

  stockResult.innerHTML = `
    <h3>${data.consulta}</h3>
    <p>${data.fecha} · ${data.hora}</p>
    <div class="sales-summary-cards">${cards}</div>
    <div class="chart-container chart-container--sm chart-container--inline"><canvas id="stockLocalChart"></canvas></div>
    ${buildTable(["Sucursal", "Valor inventario", "Items", "Alertas", "Estado"], rows)}
  `;

  renderStockLocalAllChart(data);
}

function renderStockLocalAllChart(data) {
  const labels = data.sucursales.map((b) => b.sucursal);
  const capital = data.sucursales.map((b) => Number(b.resumen_inventario.valor_total_inv_clp));
  const alertas = data.sucursales.map((b) => Number(b.resumen_inventario.alertas_reposicion));

  createChart("stockLocalChart", {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Capital inmovilizado (CLP)",
          data: capital,
          backgroundColor: [chartColors[0].bg, chartColors[1].bg, chartColors[2].bg],
          borderColor: [chartColors[0].border, chartColors[1].border, chartColors[2].border],
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: "y",
        },
        {
          label: "Alertas de reposicion",
          data: alertas,
          backgroundColor: [chartColors[2].bg, chartColors[2].bg, chartColors[2].bg],
          borderColor: [chartColors[2].border, chartColors[2].border, chartColors[2].border],
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: "y1",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#e2e8f0" } },
        title: {
          display: true,
          text: "Capital inmovilizado y alertas por sucursal",
          color: "#e2e8f0",
          font: { size: 13, weight: "600" },
          padding: { bottom: 12 },
        },
      },
      scales: {
        y: scaleDefaults({
          position: "left",
          title: { display: true, text: "Capital CLP", color: "#64748b", font: { size: 11 } },
        }),
        y1: scaleDefaults({
          position: "right",
          grid: { drawOnChartArea: false },
          title: { display: true, text: "Alertas", color: "#64748b", font: { size: 11 } },
        }),
        x: scaleDefaults({ grid: { display: false } }),
      },
    },
  });
}

function renderStockLocalSingle(data) {
  const rows = data.productos.map((item) => [
    item.producto,
    item.categoria,
    formatNumber(item.stock_actual),
    formatNumber(item.vendidas_hoy),
    formatNumber(item.reabastecido_hoy),
    item.porcentaje_cap,
    buildBadge(item.estado, stockStateClass(item.estado)),
  ]);

  renderStockStatsCards(
    `${formatNumber(data.resumen_inventario.alertas_reposicion)} alertas`,
    data.sucursal,
    formatCurrency(data.resumen_inventario.valor_total_inv_clp)
  );

  stockResult.innerHTML = `
    <h3>${data.sucursal}</h3>
    <p>${data.direccion} · ${data.fecha} · ${data.hora_consulta}</p>
    <div class="sales-summary-cards">
      <article>
        <span>Inventario</span>
        <strong>${formatCurrency(data.resumen_inventario.valor_total_inv_clp)}</strong>
        <p>${formatNumber(data.resumen_inventario.total_items_distintos)} productos distintos</p>
      </article>
      <article>
        <span>Alertas</span>
        <strong>${formatNumber(data.resumen_inventario.alertas_reposicion)}</strong>
        <p>Estado tienda: ${data.estado_tienda}</p>
      </article>
      <article>
        <span>Categoria consultada</span>
        <strong>${Object.keys(data.por_categoria || {}).join(", ") || "Todas"}</strong>
        <p>Horario: ${data.horario}</p>
      </article>
    </div>
    <div class="chart-container chart-container--sm chart-container--inline"><canvas id="stockSingleChart"></canvas></div>
    ${buildTable(["Producto", "Categoria", "Stock actual", "Vendidas hoy", "Reabastecido", "% capacidad", "Estado"], rows)}
  `;

  renderStockSingleChart(data);
}

function renderStockSingleChart(data) {
  const products = data.productos || [];
  if (!products.length) return;

  const labels = products.map((p) => p.producto);
  const stock = products.map((p) => Number(p.stock_actual || 0));
  const sold = products.map((p) => Number(p.vendidas_hoy || 0));

  createChart("stockSingleChart", {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Stock actual",
          data: stock,
          backgroundColor: chartColors[3].bg,
          borderColor: chartColors[3].border,
          borderWidth: 2,
          borderRadius: 4,
        },
        {
          label: "Vendidas hoy",
          data: sold,
          backgroundColor: chartColors[1].bg,
          borderColor: chartColors[1].border,
          borderWidth: 2,
          borderRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#e2e8f0" } },
        title: {
          display: true,
          text: `Stock vs ventas del dia — ${data.sucursal}`,
          color: "#e2e8f0",
          font: { size: 13, weight: "600" },
          padding: { bottom: 12 },
        },
      },
      scales: {
        x: scaleDefaults({ grid: { display: false }, ticks: { maxRotation: 45, font: { size: 10 } } }),
        y: scaleDefaults(),
      },
    },
  });
}

function renderStockDispatches(data) {
  const rows = data.despachos.map((dispatch) => [
    dispatch.sucursal,
    formatNumber(dispatch.total_productos),
    formatCurrency(dispatch.valor_total_clp),
    dispatch.items[0]?.hora_despacho || "-",
    dispatch.items[dispatch.items.length - 1]?.hora_despacho || "-",
  ]);

  const cards = data.despachos
    .map(
      (dispatch) => `
        <article>
          <span>${dispatch.sucursal}</span>
          <strong>${formatCurrency(dispatch.valor_total_clp)}</strong>
          <p>${formatNumber(dispatch.total_productos)} productos · Guia inicial: ${dispatch.items[0]?.guia || "-"}</p>
        </article>
      `
    )
    .join("");

  const totalValue = data.despachos.reduce((sum, dispatch) => sum + Number(dispatch.valor_total_clp || 0), 0);

  renderStockStatsCards(
    `${data.despachos.length} despachos`,
    data.cd,
    formatCurrency(totalValue)
  );

  stockResult.innerHTML = `
    <h3>${data.tipo}</h3>
    <p>${data.cd} · ${data.fecha} · ${data.dia_semana}</p>
    <div class="sales-summary-cards">${cards}</div>
    <div class="chart-container chart-container--sm chart-container--inline"><canvas id="stockDispatchChart"></canvas></div>
    ${buildTable(["Sucursal", "Productos", "Valor costo", "Primer despacho", "Ultimo despacho"], rows)}
  `;

  renderStockDispatchChart(data);
}

function renderStockDispatchChart(data) {
  const labels = data.despachos.map((d) => d.sucursal);
  const values = data.despachos.map((d) => Number(d.valor_total_clp || 0));
  const products = data.despachos.map((d) => Number(d.total_productos || 0));

  createChart("stockDispatchChart", {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Valor despacho (CLP)",
          data: values,
          backgroundColor: [chartColors[0].bg, chartColors[1].bg, chartColors[3].bg],
          borderColor: [chartColors[0].border, chartColors[1].border, chartColors[3].border],
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: "y",
        },
        {
          label: "Productos despachados",
          data: products,
          backgroundColor: [chartColors[4].bg, chartColors[4].bg, chartColors[4].bg],
          borderColor: [chartColors[4].border, chartColors[4].border, chartColors[4].border],
          borderWidth: 2,
          borderRadius: 6,
          yAxisID: "y1",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#e2e8f0" } },
        title: {
          display: true,
          text: "Despachos del dia por sucursal",
          color: "#e2e8f0",
          font: { size: 13, weight: "600" },
          padding: { bottom: 12 },
        },
      },
      scales: {
        y: scaleDefaults({
          position: "left",
          title: { display: true, text: "Valor CLP", color: "#64748b", font: { size: 11 } },
        }),
        y1: scaleDefaults({
          position: "right",
          grid: { drawOnChartArea: false },
          title: { display: true, text: "Productos", color: "#64748b", font: { size: 11 } },
        }),
        x: scaleDefaults({ grid: { display: false } }),
      },
    },
  });
}

function renderStockResponse(data, view, detail) {
  if (view === "cd") {
    if (detail === "resumen") {
      renderStockCdSummary(data);
      return;
    }

    if (detail === "operaciones") {
      renderStockCdOperations(data);
      return;
    }

    renderStockCdState(data);
    return;
  }

  if (view === "local") {
    if (Array.isArray(data.sucursales)) {
      renderStockLocalAll(data);
      return;
    }

    renderStockLocalSingle(data);
    return;
  }

  renderStockDispatches(data);
}

async function loadStock(view, detail, sucursal, categoria) {
  stockResult.innerHTML = '<p class="empty-state">Consultando stock...</p>';
  const url = buildStockUrl(view, detail, sucursal, categoria);
  const data = await fetchJson(url, appConfig.apis.stock.token);
  renderStockResponse(data, view, detail);
  return data;
}

// ---- Event listeners ----

salesMode.addEventListener("change", () => {
  salesHour.disabled = salesMode.value !== "hora";
});

loadProvidersButton.addEventListener("click", async () => {
  try {
    await loadProviders();
  } catch (error) {
    providerGrid.innerHTML = `<article class="provider-card"><h3>Error</h3><p class="provider-meta">${error.message}</p></article>`;
  }
});

salesForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(salesForm);
  const sucursal = String(data.get("sucursal"));
  const modo = String(data.get("modo"));
  const hora = String(data.get("hora") || "14");

  try {
    await loadSales(sucursal, modo, hora);
  } catch (error) {
    salesResult.innerHTML = `<p class="empty-state">${error.message}</p>`;
  }
});

stockView.addEventListener("change", updateStockControls);

stockForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = new FormData(stockForm);
  const view = String(data.get("vista"));
  const detail = String(data.get("detalle"));
  const sucursal = String(data.get("sucursal"));
  const categoria = String(data.get("categoria"));

  try {
    await loadStock(view, detail, sucursal, categoria);
  } catch (error) {
    stockResult.innerHTML = `<p class="empty-state">${error.message}</p>`;
  }
});

// ---- Init ----

async function init() {
  salesHour.disabled = salesMode.value !== "hora";
  updateStockControls();
  updateActionAvailability();

  fileConfig = await loadFileConfig();
  applyConfig(fileConfig);

}

init();
