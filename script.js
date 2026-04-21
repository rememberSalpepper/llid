const storageKey = "lidl-multicloud-links";

const linkMap = {
  ventas_onedrive: "#",
  ventas_drive: "#",
  proveedores_onedrive: "#",
  proveedores_drive: "#",
  marketing_onedrive: "#",
  marketing_drive: "#",
};

const departments = {
  ventas: ["ventas_onedrive", "ventas_drive"],
  proveedores: ["proveedores_onedrive", "proveedores_drive"],
  marketing: ["marketing_onedrive", "marketing_drive"],
};

const providerKeys = ["lacteos", "aves", "vacunos", "vegetales"];
const branchKeys = ["las_condes", "santiago_centro", "renca"];

const apiConfig = {
  providers: {
    baseUrl: "https://lorenzoc.cl/api/api.php",
    token: "lidl-proveedores-2024",
  },
  sales: {
    baseUrl: "https://lorenzoc.cl/api/ventas.php",
    token: "lidl-sucursales-2024",
  },
};

const form = document.getElementById("cloudForm");
const configPanel = document.getElementById("configPanel");
const toggleButton = document.getElementById("toggleConfig");
const clearButton = document.getElementById("clearConfig");

const loadProvidersButton = document.getElementById("loadProviders");
const runExercisesButton = document.getElementById("runExercises");
const providerGrid = document.getElementById("providerGrid");
const providerStats = document.getElementById("providerStats");
const salesForm = document.getElementById("salesForm");
const salesMode = document.getElementById("salesMode");
const salesHour = document.getElementById("salesHour");
const salesResult = document.getElementById("salesResult");
const exerciseGrid = document.getElementById("exerciseGrid");

function loadLinks() {
  try {
    return { ...linkMap, ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
  } catch {
    return { ...linkMap };
  }
}

function saveLinks(values) {
  localStorage.setItem(storageKey, JSON.stringify(values));
}

function getDepartmentStatus(values, department) {
  const [onedrive, drive] = departments[department];
  const hasOnedrive = Boolean(values[onedrive] && values[onedrive] !== "#");
  const hasDrive = Boolean(values[drive] && values[drive] !== "#");

  if (hasOnedrive && hasDrive) {
    return "OneDrive y Google Drive configurados correctamente.";
  }

  if (hasOnedrive || hasDrive) {
    return "Configuracion parcial: falta una de las nubes.";
  }

  return "Sin enlaces SaaS cargados. Usa el panel de configuracion.";
}

function renderLinks() {
  const values = loadLinks();

  document.querySelectorAll("[data-link]").forEach((anchor) => {
    const key = anchor.dataset.link;
    const url = values[key];
    const isActive = Boolean(url && url !== "#");

    anchor.href = isActive ? url : "#";
    anchor.target = isActive ? "_blank" : "";
    anchor.rel = isActive ? "noreferrer noopener" : "";
    anchor.classList.toggle("is-disabled", !isActive);
    anchor.title = isActive ? "Abrir enlace compartido" : "Falta configurar este enlace";
  });

  Object.keys(departments).forEach((department) => {
    const status = document.querySelector(`[data-status="${department}"]`);
    status.textContent = getDepartmentStatus(values, department);
  });

  Object.entries(values).forEach(([key, value]) => {
    if (form.elements[key]) {
      form.elements[key].value = value === "#" ? "" : value;
    }
  });
}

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

async function fetchJson(url, token) {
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

function renderProviderStats(cards) {
  if (!cards.length) {
    return;
  }

  const totals = cards.map((item) => ({
    key: item.key,
    provider: item.data.proveedor,
    totalStock: item.data.datos.productos.reduce((sum, product) => sum + Number(product.stock_disponible || 0), 0),
  }));

  const topProvider = [...totals].sort((a, b) => b.totalStock - a.totalStock)[0];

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
      <span>Demanda edge</span>
      <strong>Lista para cruce con ventas</strong>
    </article>
  `;
}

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

function renderProviders(cards) {
  providerGrid.innerHTML = cards
    .map(({ key, data }) => {
      const productKeys = Array.from(
        new Set(data.datos.productos.flatMap((product) => Object.keys(product)))
      );

      const headers = productKeys.map((value) => value.replaceAll("_", " "));
      const rows = data.datos.productos.map((product) =>
        productKeys.map((field) => {
          const value = product[field];
          return Array.isArray(value) ? value.join(", ") : String(value ?? "-");
        })
      );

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
  providerGrid.innerHTML = '<article class="exercise-card"><h3>Cargando proveedores</h3><p>Consultando las 4 APIs de proveedores...</p></article>';

  const cards = await Promise.all(
    providerKeys.map(async (key) => ({
      key,
      data: await fetchJson(`${apiConfig.providers.baseUrl}?proveedor=${key}`, apiConfig.providers.token),
    }))
  );

  renderProviderStats(cards);
  renderProviders(cards);
  return cards;
}

function buildSalesUrl(sucursal, modo, hora) {
  const params = new URLSearchParams({ sucursal });

  if (modo === "hora") {
    params.set("hora", hora);
  }

  if (modo === "resumen") {
    params.set("resumen", "1");
  }

  return `${apiConfig.sales.baseUrl}?${params.toString()}`;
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
    ${buildTable(["Sucursal", "Comuna", "Transacciones", "Venta total", "Ticket promedio", "Estado"], rows)}
  `;
}

function renderSalesSingle(data) {
  const topProducts = (data.resumen_hora?.top3_productos || []).map((product) =>
    `<li>${product.nombre}: ${formatNumber(product.unidades)} uds · ${formatCurrency(product.total_clp)}</li>`
  );

  const transactionRows = (data.transacciones || []).slice(0, 8).map((transaction) => [
    transaction.boleta,
    transaction.hora,
    formatNumber(transaction.n_items),
    formatCurrency(transaction.total_clp),
    transaction.items.map((item) => `${item.producto} (${item.proveedor}) x${item.cantidad}`).join("<br>"),
  ]);

  const summary = data.resumen_hora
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
          <strong>${formatNumber(data.total_transacciones || 0)}</strong>
        </article>
        <article>
          <span>Venta acumulada</span>
          <strong>${formatCurrency(data.total_venta_clp || 0)}</strong>
        </article>
        <article>
          <span>Ticket promedio</span>
          <strong>${formatCurrency(data.ticket_promedio || 0)}</strong>
        </article>
      </div>
    `;

  salesResult.innerHTML = `
    <h3>${data.sucursal}</h3>
    <p>${data.comuna} · ${data.fecha} · ${data.dia_semana}${data.hora_bloque ? ` · ${data.hora_bloque}` : ""}</p>
    ${summary}
    <h4>Top productos</h4>
    <ul class="bullet-list">${topProducts.join("") || "<li>Sin detalle disponible en este modo.</li>"}</ul>
    <h4>Transacciones destacadas</h4>
    ${transactionRows.length ? buildTable(["Boleta", "Hora", "Items", "Total", "Detalle"], transactionRows) : '<p class="empty-state">Este modo no entrega transacciones detalladas.</p>'}
  `;
}

async function loadSales(sucursal, modo, hora) {
  salesResult.innerHTML = '<p class="empty-state">Consultando API de ventas...</p>';
  const url = buildSalesUrl(sucursal, modo, hora);
  const data = await fetchJson(url, apiConfig.sales.token);

  if (Array.isArray(data.sucursales)) {
    renderSalesSummaryAll(data);
  } else {
    renderSalesSingle(data);
  }

  return data;
}

function aggregateDemandByProvider(branchSales) {
  return branchSales.reduce(
    (accumulator, branch) => {
      (branch.transacciones || []).forEach((transaction) => {
        transaction.items.forEach((item) => {
          accumulator[item.proveedor] = (accumulator[item.proveedor] || 0) + Number(item.cantidad || 0);
        });
      });

      return accumulator;
    },
    { lacteos: 0, aves: 0, vacunos: 0, vegetales: 0 }
  );
}

function renderExercises({ providers, branchesSummary, hourlyComparison, demandAnalysis }) {
  const providerRows = providers.map(({ data }) => {
    const totalStock = data.datos.productos.reduce((sum, product) => sum + Number(product.stock_disponible || 0), 0);
    return [data.proveedor, formatNumber(totalStock), data.datos.region, data.datos.productos.length];
  });

  const summaryRows = branchesSummary.sucursales.map((branch) => [
    branch.sucursal,
    formatNumber(branch.total_transacciones),
    formatCurrency(branch.total_venta_clp),
    formatCurrency(branch.ticket_promedio),
  ]);

  const peakRows = hourlyComparison.map((entry) => [
    entry.hour,
    formatNumber(entry.data.resumen_hora.transacciones),
    formatCurrency(entry.data.resumen_hora.total_venta_clp),
    formatCurrency(entry.data.resumen_hora.ticket_promedio),
  ]);

  const demandRows = demandAnalysis.rows.map((row) => [
    row.proveedor,
    formatNumber(row.demandaHoraPunta),
    formatNumber(row.proyeccionDia),
    formatNumber(row.stock),
    row.estado,
  ]);

  exerciseGrid.innerHTML = `
    <article class="exercise-card">
      <h3>1. Comparacion de stocks de proveedores</h3>
      <p>Se consultaron los cuatro proveedores reales y se sumo el stock disponible informado por cada API.</p>
      ${buildTable(["Proveedor", "Stock total", "Region", "Productos"], providerRows)}
    </article>

    <article class="exercise-card">
      <h3>2. Comparativo de sucursales</h3>
      <p>Resumen del dia para Las Condes, Santiago Centro y Renca usando la API de ventas.</p>
      ${buildTable(["Sucursal", "Transacciones", "Venta total", "Ticket promedio"], summaryRows)}
    </article>

    <article class="exercise-card">
      <h3>3. Analisis horario en Las Condes</h3>
      <p>Se comparan las 08h, 13h y 19h para validar el comportamiento esperado de la curva horaria.</p>
      ${buildTable(["Hora", "Transacciones", "Venta total", "Ticket promedio"], peakRows)}
    </article>

    <article class="exercise-card">
      <h3>4. Cruce demanda vs stock</h3>
      <p>Proyeccion simple del dia basada en la hora punta 14:00 de las tres sucursales. Multiplica la demanda observada por 8 bloques horarios para estimar pedido diario.</p>
      ${buildTable(["Proveedor", "Demanda 14h", "Proyeccion dia", "Stock", "Estado"], demandRows)}
      <span class="${statusClass(demandAnalysis.level)}">${demandAnalysis.message}</span>
    </article>
  `;

  providerStats.innerHTML = `
    <article>
      <span>Estado proveedores</span>
      <strong>4 APIs operativas</strong>
    </article>
    <article>
      <span>Mayor stock</span>
      <strong>${demandAnalysis.topStockProvider}</strong>
    </article>
    <article>
      <span>Demanda edge</span>
      <strong>${demandAnalysis.message}</strong>
    </article>
  `;
}

async function runExercises() {
  exerciseGrid.innerHTML = '<article class="exercise-card"><h3>Ejecutando ejercicios</h3><p>Consultando proveedores, resumen de sucursales y horas punta...</p></article>';

  const providers = await Promise.all(
    providerKeys.map(async (key) => ({
      key,
      data: await fetchJson(`${apiConfig.providers.baseUrl}?proveedor=${key}`, apiConfig.providers.token),
    }))
  );

  const [branchesSummary, ...branchHours] = await Promise.all([
    fetchJson(`${apiConfig.sales.baseUrl}?sucursal=todas&resumen=1`, apiConfig.sales.token),
    fetchJson(`${apiConfig.sales.baseUrl}?sucursal=las_condes&hora=8`, apiConfig.sales.token),
    fetchJson(`${apiConfig.sales.baseUrl}?sucursal=las_condes&hora=13`, apiConfig.sales.token),
    fetchJson(`${apiConfig.sales.baseUrl}?sucursal=las_condes&hora=19`, apiConfig.sales.token),
    fetchJson(`${apiConfig.sales.baseUrl}?sucursal=las_condes&hora=14`, apiConfig.sales.token),
    fetchJson(`${apiConfig.sales.baseUrl}?sucursal=santiago_centro&hora=14`, apiConfig.sales.token),
    fetchJson(`${apiConfig.sales.baseUrl}?sucursal=renca&hora=14`, apiConfig.sales.token),
  ]);

  const hourlyComparison = [
    { hour: "08:00", data: branchHours[0] },
    { hour: "13:00", data: branchHours[1] },
    { hour: "19:00", data: branchHours[2] },
  ];

  const demandByProvider = aggregateDemandByProvider([branchHours[3], branchHours[4], branchHours[5]]);
  const topStock = providers
    .map(({ data }) => ({
      name: data.proveedor,
      stock: data.datos.productos.reduce((sum, product) => sum + Number(product.stock_disponible || 0), 0),
    }))
    .sort((a, b) => b.stock - a.stock)[0];

  const demandRows = providers.map(({ key, data }) => {
    const stock = data.datos.productos.reduce((sum, product) => sum + Number(product.stock_disponible || 0), 0);
    const demandaHoraPunta = Number(demandByProvider[key] || 0);
    const proyeccionDia = demandaHoraPunta * 8;
    const coverage = stock - proyeccionDia;
    const estado = coverage >= 0 ? "Stock suficiente" : "Reponer";

    return {
      proveedor: data.proveedor,
      demandaHoraPunta,
      proyeccionDia,
      stock,
      estado,
      coverage,
    };
  });

  const shortages = demandRows.filter((row) => row.coverage < 0).length;
  const demandAnalysis = {
    rows: demandRows,
    topStockProvider: `${topStock.name} · ${formatNumber(topStock.stock)}`,
    level: shortages === 0 ? "ok" : shortages <= 2 ? "warn" : "bad",
    message:
      shortages === 0
        ? "La proyeccion simple indica abastecimiento sostenible en hora punta."
        : `Se detectan ${shortages} proveedor(es) con necesidad de reposicion proyectada.`,
  };

  renderExercises({ providers, branchesSummary, hourlyComparison, demandAnalysis });
}

toggleButton.addEventListener("click", () => {
  configPanel.classList.toggle("hidden");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const values = { ...linkMap };

  data.forEach((value, key) => {
    values[key] = String(value).trim() || "#";
  });

  saveLinks(values);
  renderLinks();
  alert("Enlaces guardados correctamente.");
});

clearButton.addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  form.reset();
  renderLinks();
});

salesMode.addEventListener("change", () => {
  salesHour.disabled = salesMode.value !== "hora";
});

loadProvidersButton.addEventListener("click", async () => {
  try {
    await loadProviders();
  } catch (error) {
    providerGrid.innerHTML = `<article class="exercise-card"><h3>Error al cargar proveedores</h3><p>${error.message}</p></article>`;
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

runExercisesButton.addEventListener("click", async () => {
  try {
    await runExercises();
  } catch (error) {
    exerciseGrid.innerHTML = `<article class="exercise-card"><h3>Error al ejecutar ejercicios</h3><p>${error.message}</p></article>`;
  }
});

salesHour.disabled = salesMode.value !== "hora";
renderLinks();
