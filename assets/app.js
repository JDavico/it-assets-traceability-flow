(() => {
  "use strict";

  const data = window.IT_ASSETS_DATA;
  if (!data) return;

  const VIEW_ORDER = ["bpmn", "arquitectura", "webapps"];
  const STORAGE_THEME = "it_assets_flow_theme";
  let masterViewer = null;
  let webAppViewer = null;
  let currentWebAppKey = "etiquetas";

  const TYPE_LABELS = {
    start: "Evento de inicio",
    end: "Evento de fin",
    task: "Actividad",
    subprocess: "Subproceso (Web App)",
    decision: "Decisión (compuerta)",
    doc: "Documento / evidencia",
    db: "Base de datos (Sheets)"
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    /* Tema claro como predeterminado por defecto (R195) */
    const initial = saved === "dark" ? "dark" : "light";
    applyTheme(initial);

    $("#btn-theme").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_THEME, theme);
    const label = $("#theme-label");
    if (label) label.textContent = theme === "dark" ? "Claro" : "Oscuro";
  }

  function initFullscreen() {
    const btn = $("#btn-present");
    if (!btn) return;
    btn.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", () => {
      const active = Boolean(document.fullscreenElement);
      const label = btn.querySelector(".btn-label");
      if (label) label.textContent = active ? "Salir" : "Presentar";
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function switchView(viewId, updateHash = true) {
    if (!VIEW_ORDER.includes(viewId)) viewId = "bpmn";
    $$(".nav-tab").forEach((tab) => {
      const active = tab.dataset.view === viewId;
      tab.setAttribute("aria-selected", String(active));
    });
    $$(".view-panel").forEach((panel) => {
      const active = panel.id === `view-${viewId}`;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    $("#main-content")?.classList.toggle("is-bpmn-mode", viewId === "bpmn" || viewId === "webapps");
    if (viewId === "bpmn") {
      requestAnimationFrame(() => masterViewer?.refreshCurrentFit?.());
    } else if (viewId === "webapps") {
      requestAnimationFrame(() => webAppViewer?.refreshCurrentFit?.());
    }
    if (updateHash) {
      history.replaceState(null, "", `#${viewId}`);
    }
  }

  function initNavigation() {
    $$(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    const hashView = window.location.hash.replace("#", "");
    if (VIEW_ORDER.includes(hashView)) {
      switchView(hashView, false);
    } else {
      switchView("bpmn", false);
    }

    window.addEventListener("hashchange", () => {
      const next = window.location.hash.replace("#", "");
      if (VIEW_ORDER.includes(next)) switchView(next, false);
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.target && ["INPUT", "TEXTAREA", "SELECT"].includes(ev.target.tagName)) return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (ev.key >= "1" && ev.key <= String(VIEW_ORDER.length)) {
        switchView(VIEW_ORDER[Number(ev.key) - 1]);
      } else if (ev.key === "Escape") {
        masterViewer?.clearSelection?.();
        webAppViewer?.clearSelection?.();
      } else if (ev.key.toLowerCase() === "t") {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(current === "dark" ? "light" : "dark");
      } else if (ev.key.toLowerCase() === "f") {
        toggleFullscreen();
      }
    });
  }

  function renderKpis() {
    const grid = $("#kpi-grid");
    grid.innerHTML = data.kpis
      .map(
        (k) => `
        <div class="kpi-card">
          <dt>${k.label}</dt>
          <dd>${k.value}</dd>
        </div>`
      )
      .join("");
  }

  function renderMaestro() {
    const layersBoard = $("#layers-board");
    const circuitsSplit = $("#circuits-split");

    layersBoard.innerHTML = data.layers
      .map(
        (layer) => `
        <button type="button" class="layer-card" data-inspect="${layer.id}" data-accent="${layer.accent}">
          <span class="card-tag">${layer.tag}</span>
          <h4>${layer.title}</h4>
          <p>${layer.short}</p>
        </button>`
      )
      .join("");

    circuitsSplit.innerHTML = data.circuits
      .map(
        (c) => `
        <button type="button" class="circuit-card" data-inspect="${c.id}">
          <span class="card-tag">${c.tag}</span>
          <h4>${c.title}</h4>
          <p>${c.short}</p>
          <ol class="circuit-steps">
            ${c.steps.map((s) => `<li>${s}</li>`).join("")}
          </ol>
        </button>`
      )
      .join("");

    const allItems = [...data.layers, ...data.circuits];
    const selectItem = (id) => {
      const item = allItems.find((x) => x.id === id) || allItems[0];
      $$("[data-inspect]").forEach((btn) => {
        btn.classList.toggle("is-selected", btn.dataset.inspect === item.id);
      });
      $("#inspector-title").textContent = item.title;
      $("#inspector-summary").textContent = item.short;
      $("#inspector-bullets").innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");
    };

    $$("[data-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => selectItem(btn.dataset.inspect));
    });

    selectItem("appsheet");
  }

  function openWebAppSubflow(key) {
    const all = window.IT_ASSETS_BPMN_WEBAPPS;
    if (!all || !all[key]) key = "etiquetas";
    currentWebAppKey = key;

    $$(".wa-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.wa === key));
    });

    const mount = $("#bpmn-webapp-mount");
    const drawer = $("#webapp-drawer");
    if (!mount || !window.createBpmnViewer) return;

    if (webAppViewer) {
      webAppViewer.destroy?.();
      webAppViewer = null;
    }
    if (drawer) drawer.hidden = true;

    const closeDrawer = () => {
      if (drawer) drawer.hidden = true;
    };

    webAppViewer = window.createBpmnViewer({
      container: mount,
      diagram: all[key],
      onClearSelection: closeDrawer,
      onSelectNode(node, lane, stepNote) {
        if (drawer) drawer.hidden = false;
        $("#wa-ins-type").textContent = TYPE_LABELS[node.type] || "Elemento";
        $("#wa-ins-lane").textContent = lane ? lane.label : node.actor;
        $("#wa-ins-title").textContent = node.lines.join(" ");
        $("#wa-ins-summary").textContent = node.summary;

        const stepEl = $("#wa-ins-step");
        if (stepNote) {
          stepEl.textContent = stepNote;
          stepEl.hidden = false;
        } else {
          stepEl.hidden = true;
        }

        $("#wa-ins-io").innerHTML = `
          <div><dt>Actor / componente</dt><dd>${node.actor}</dd></div>
          <div><dt>Entrada</dt><dd>${node.inputs}</dd></div>
          <div><dt>Salida</dt><dd>${node.outputs}</dd></div>
        `;

        $("#wa-ins-rules").innerHTML = (node.rules || [])
          .map((r) => `<li>${r}</li>`)
          .join("");
      }
    });
  }

  function initWebAppsBpmn() {
    const all = window.IT_ASSETS_BPMN_WEBAPPS;
    const tabsWrap = $("#webapp-tabs");
    if (!all || !tabsWrap) return;

    tabsWrap.innerHTML = Object.entries(all)
      .map(
        ([key, d], idx) => `
        <button type="button" class="wa-tab" role="tab" data-wa="${key}" aria-selected="${idx === 0}">
          <span class="wa-tab-code">${d.tabCode}</span>
          <span>${d.tabLabel}</span>
        </button>`
      )
      .join("");

    $$(".wa-tab", tabsWrap).forEach((btn) => {
      btn.addEventListener("click", () => openWebAppSubflow(btn.dataset.wa));
    });

    $("#wa-drawer-close")?.addEventListener("click", () => {
      webAppViewer?.clearSelection?.();
      const drawer = $("#webapp-drawer");
      if (drawer) drawer.hidden = true;
    });

    $("#btn-back-master")?.addEventListener("click", () => {
      switchView("bpmn");
    });

    openWebAppSubflow(currentWebAppKey);
  }

  function initMasterBpmn() {
    const mount = $("#bpmn-master-mount");
    if (!mount || !window.createBpmnViewer || !window.IT_ASSETS_BPMN_MASTER) return;

    const drawer = $("#bpmn-drawer");
    const closeDrawer = () => {
      if (drawer) drawer.hidden = true;
    };

    $("#bpmn-drawer-close")?.addEventListener("click", () => {
      masterViewer?.clearSelection?.();
      closeDrawer();
    });

    masterViewer = window.createBpmnViewer({
      container: mount,
      diagram: window.IT_ASSETS_BPMN_MASTER,
      onClearSelection: closeDrawer,
      onSelectNode(node, lane, stepNote) {
        if (drawer) drawer.hidden = false;
        $("#bpmn-ins-type").textContent = TYPE_LABELS[node.type] || "Elemento";
        $("#bpmn-ins-lane").textContent = lane ? lane.label : node.actor;
        $("#bpmn-ins-title").textContent = node.lines.join(" ");
        $("#bpmn-ins-summary").textContent = node.summary;

        const stepEl = $("#bpmn-ins-step");
        if (stepNote) {
          stepEl.textContent = stepNote;
          stepEl.hidden = false;
        } else {
          stepEl.hidden = true;
        }

        $("#bpmn-ins-io").innerHTML = `
          <div><dt>Actor / componente</dt><dd>${node.actor}</dd></div>
          <div><dt>Entrada</dt><dd>${node.inputs}</dd></div>
          <div><dt>Salida</dt><dd>${node.outputs}</dd></div>
        `;

        $("#bpmn-ins-rules").innerHTML = (node.rules || [])
          .map((r) => `<li>${r}</li>`)
          .join("");

        const jumpsWrap = $("#bpmn-ins-jumps");
        const links = node.webAppLinks || (node.webAppLink ? [{ key: node.webAppLink, label: "Ver subflujo en 6 Web Apps →" }] : []);
        if (jumpsWrap) {
          if (links.length) {
            jumpsWrap.hidden = false;
            jumpsWrap.innerHTML = links
              .map((l) => `<button type="button" class="jump-btn" data-jump-wa="${l.key}">${l.label}</button>`)
              .join("");
            $$("[data-jump-wa]", jumpsWrap).forEach((btn) => {
              btn.addEventListener("click", () => {
                openWebAppSubflow(btn.dataset.jumpWa);
                switchView("webapps");
              });
            });
          } else {
            jumpsWrap.hidden = true;
            jumpsWrap.innerHTML = "";
          }
        }
      }
    });
  }

  renderKpis();
  initMasterBpmn();
  renderMaestro();
  initWebAppsBpmn();
  initTheme();
  initFullscreen();
  initNavigation();
})();
