(() => {
  "use strict";

  const data = window.IT_ASSETS_DATA;
  if (!data) return;

  const VIEW_ORDER = ["bpmn", "webapps", "arquitectura"];
  const STORAGE_THEME = "it_assets_flow_theme";
  let masterViewer = null;
  let webAppViewer = null;
  let resetArchSelection = null;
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
        resetArchSelection?.();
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
    if (!grid) return;
    grid.innerHTML = data.kpis
      .map(
        (k) => `
        <div class="kpi-chip">
          <dd>${k.value}</dd>
          <dt>${k.label}</dt>
        </div>`
      )
      .join("");
  }

  function renderArquitectura() {
    renderArchSvg();
    renderArchSubpanels();
    initArchSubtabs();
  }

  function renderArchSvg() {
    const mount = $("#arch-svg-mount");
    if (!mount || !data.archNodes) return;

    const NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs = {}, parent = null) => {
      const n = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
      if (parent) parent.appendChild(n);
      return n;
    };

    const svg = mk("svg", {
      class: "arch-svg",
      viewBox: "0 0 1110 478",
      role: "img",
      "aria-label": "Diagrama interactivo de arquitectura de IT Assets Traceability App"
    });

    const defs = mk("defs", {}, svg);
    const addMarker = (id, color, rev = false) => {
      const m = mk("marker", {
        id, markerWidth: 11, markerHeight: 11,
        refX: rev ? 2 : 9, refY: 5.5,
        orient: "auto", markerUnits: "userSpaceOnUse"
      }, defs);
      mk("path", {
        d: rev ? "M9 2 L2 5.5 L9 9" : "M2 2 L9 5.5 L2 9",
        fill: "none", stroke: color, "stroke-width": 2.2,
        "stroke-linecap": "round", "stroke-linejoin": "round"
      }, m);
    };
    addMarker("arch-arr", "var(--edge-default)", false);
    addMarker("arch-arr-rev", "var(--edge-default)", true);
    addMarker("arch-arr-hi", "var(--brand-emerald)", false);
    addMarker("arch-arr-hi-rev", "var(--brand-emerald)", true);

    /* Contenedor Google Workspace */
    mk("rect", { x: 254, y: 14, width: 598, height: 452, rx: 16, class: "arch-boundary" }, svg);
    const bLbl = mk("text", { x: 553, y: 36, "text-anchor": "middle", class: "arch-boundary-label" }, svg);
    bLbl.textContent = "Google Workspace de la organización (costo adicional cero)";

    const linksG = mk("g", { class: "arch-links-layer" }, svg);
    const nodesG = mk("g", { class: "arch-nodes-layer" }, svg);

    data.archLinks.forEach((lk) => {
      const g = mk("g", {
        class: "arch-link-group",
        "data-from": lk.from,
        "data-to": lk.to
      }, linksG);
      const d = lk.pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
      const pAttrs = {
        d, class: "arch-link",
        "marker-end": "url(#arch-arr)"
      };
      if (lk.bidir) pAttrs["marker-start"] = "url(#arch-arr-rev)";
      mk("path", pAttrs, g);

      const mid = lk.pts[Math.floor(lk.pts.length / 2)];
      const prev = lk.pts[Math.max(0, Math.floor(lk.pts.length / 2) - 1)];
      const lx = lk.labelAt ? lk.labelAt[0] : (mid[0] + prev[0]) / 2;
      const ly = lk.labelAt ? lk.labelAt[1] : (mid[1] + prev[1]) / 2 - 6;
      const t = mk("text", { x: lx, y: ly, class: "arch-link-label" }, g);
      t.textContent = lk.label;
    });

    data.archNodes.forEach((n) => {
      const g = mk("g", {
        class: "arch-node",
        "data-arch-id": n.id,
        role: "button",
        tabindex: "0",
        "aria-label": `${n.title}: ${n.sub}`
      }, nodesG);

      mk("rect", {
        x: n.x, y: n.y, width: n.w, height: n.h, rx: 12,
        class: "arch-node-rect", stroke: n.accent
      }, g);
      mk("rect", {
        x: n.x + 1, y: n.y + 1, width: n.w - 2, height: 7, rx: 4,
        fill: n.accent
      }, g);

      const tagT = mk("text", {
        x: n.x + n.w / 2, y: n.y + 28,
        "text-anchor": "middle", class: "arch-node-tag", fill: n.accent
      }, g);
      tagT.textContent = n.tag;

      const titleT = mk("text", {
        x: n.x + n.w / 2, y: n.y + n.h / 2 + 4,
        "text-anchor": "middle", class: "arch-node-title"
      }, g);
      titleT.textContent = n.title;

      const subT = mk("text", {
        x: n.x + n.w / 2, y: n.y + n.h / 2 + 24,
        "text-anchor": "middle", class: "arch-node-sub"
      }, g);
      subT.textContent = n.sub;

      const activate = (ev) => {
        ev?.stopPropagation?.();
        if (selectedArchId === n.id) showAllConnections();
        else selectArchNode(n.id);
      };
      g.addEventListener("click", activate);
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          activate(ev);
        }
      });
    });

    svg.addEventListener("click", (ev) => {
      if (!ev.target.closest(".arch-node")) {
        showAllConnections();
      }
    });

    mount.innerHTML = "";
    mount.appendChild(svg);

    let selectedArchId = null;

    function selectArchNode(id) {
      const item = data.archNodes.find((x) => x.id === id) || data.archNodes[0];
      selectedArchId = item.id;
      const connected = new Set([item.id]);

      svg.querySelectorAll(".arch-link-group").forEach((lg) => {
        const hit = lg.dataset.from === item.id || lg.dataset.to === item.id;
        lg.classList.toggle("is-highlight", hit);
        lg.classList.toggle("is-dimmed", !hit);
        const p = lg.querySelector(".arch-link");
        if (p) {
          p.setAttribute("marker-end", hit ? "url(#arch-arr-hi)" : "url(#arch-arr)");
          if (p.hasAttribute("marker-start")) {
            p.setAttribute("marker-start", hit ? "url(#arch-arr-hi-rev)" : "url(#arch-arr-rev)");
          }
        }
        if (hit) {
          connected.add(lg.dataset.from);
          connected.add(lg.dataset.to);
        }
      });

      svg.querySelectorAll(".arch-node").forEach((ng) => {
        const nid = ng.dataset.archId;
        ng.classList.toggle("is-selected", nid === item.id);
        ng.classList.toggle("is-dimmed", !connected.has(nid));
      });

      $("#arch-ins-tag").textContent = item.tag;
      $("#arch-ins-title").textContent = item.title;
      $("#arch-ins-summary").textContent = item.summary;
      $("#arch-ins-bullets").innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join("");
    }

    function showAllConnections() {
      selectedArchId = null;
      svg.querySelectorAll(".arch-link-group").forEach((lg) => {
        lg.classList.remove("is-highlight", "is-dimmed");
        const p = lg.querySelector(".arch-link");
        if (p) {
          p.setAttribute("marker-end", "url(#arch-arr)");
          if (p.hasAttribute("marker-start")) {
            p.setAttribute("marker-start", "url(#arch-arr-rev)");
          }
        }
      });
      svg.querySelectorAll(".arch-node").forEach((ng) => {
        ng.classList.remove("is-selected", "is-dimmed");
      });
      $("#arch-ins-tag").textContent = "Vista global";
      $("#arch-ins-title").textContent = "Ecosistema completo";
      $("#arch-ins-summary").textContent = "Cuatro capas sobre Google Workspace conectadas con el personal de TI, colaboradores y periféricos de campo sin costo adicional de licencia.";
      $("#arch-ins-bullets").innerHTML = [
        "Haz clic en cualquier bloque del diagrama para aislar únicamente sus entradas y salidas.",
        "Vuelve a hacer clic sobre el mismo bloque (o en el fondo) para restaurar la vista completa.",
        "Usa las pestañas superiores para explorar los dos circuitos, el modelo de 31 tablas o las reglas de seguridad y alcance."
      ].map((b) => `<li>${b}</li>`).join("");
    }

    resetArchSelection = showAllConnections;
    $("#btn-arch-all")?.addEventListener("click", showAllConnections);
    showAllConnections();
  }

  function renderArchSubpanels() {
    const circuitsWrap = $("#circuits-split");
    if (circuitsWrap) {
      circuitsWrap.innerHTML = data.circuits
        .map(
          (c) => `
          <article class="circuit-static-card">
            <span class="card-tag">${c.tag}</span>
            <h4>${c.title}</h4>
            <p>${c.short}</p>
            <ol class="circuit-steps">
              ${c.steps.map((s) => `<li>${s}</li>`).join("")}
            </ol>
            <ul class="inspector-list">
              ${c.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    const booksWrap = $("#books-grid");
    if (booksWrap && data.dataModel) {
      booksWrap.innerHTML = data.dataModel
        .map(
          (book) => `
          <article class="book-card" data-accent="${book.accent}">
            <div class="book-head">
              <h4>${book.book}</h4>
              <span class="card-tag">${book.stats}</span>
            </div>
            <div class="domain-list">
              ${book.groups
                .map(
                  (g) => `
                  <div class="domain-item">
                    <strong>${g.name}</strong>
                    <span>${g.detail}</span>
                  </div>`
                )
                .join("")}
            </div>
          </article>`
        )
        .join("");
    }

    const govWrap = $("#gov-grid");
    if (govWrap && data.governance) {
      govWrap.innerHTML = data.governance
        .map(
          (g) => `
          <article class="info-card">
            <span class="card-tag">${g.tag}</span>
            <h4>${g.title}</h4>
            <ul class="inspector-list">
              ${g.items.map((it) => `<li>${it}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }
  }

  function initArchSubtabs() {
    const tabs = $$("[data-arch-tab]");
    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.archTab;
        tabs.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
        $$(".arch-subpanel").forEach((p) => {
          p.hidden = p.id !== `arch-tab-${key}`;
        });
      });
    });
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
  initWebAppsBpmn();
  renderArquitectura();
  initTheme();
  initFullscreen();
  initNavigation();
})();
