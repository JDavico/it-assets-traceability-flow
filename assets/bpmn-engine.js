/* Motor SVG BPMN interactivo reutilizable
 * - Cámara alineada al aspecto real del lienzo (0 deformaciones ni saltos laterales)
 * - Cabeceras de carril fijas a la izquierda al desplazar horizontalmente
 * - Encuadre centrado con resalte de tramo en los 4 botones de etapa (sin zoom exagerado)
 * - Reproducción panorámica fluida (sin acercamientos bruscos nodo por nodo)
 */
window.createBpmnViewer = function createBpmnViewer(options) {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const {
    container,
    diagram,
    onSelectNode,
    onClearSelection,
    onOpenWebApp
  } = options;

  if (!container || !diagram) return null;

  const byId = Object.fromEntries(diagram.nodes.map((n) => [n.id, n]));
  const laneById = Object.fromEntries(diagram.lanes.map((l) => [l.id, l]));
  const [W, H] = diagram.size;
  const HEADER_W = 204; // Columna izquierda reservada para títulos de carril

  const state = {
    view: { x: 0, y: 0, w: W, h: H },
    activeZone: "all",
    circuit: "all",
    selectedId: null,
    walkthrough: null,
    stepIndex: -1,
    timer: null,
    animId: null,
    dragging: false,
    dragStart: null
  };

  const uid = `bpmn_${diagram.id}_${Math.random().toString(36).slice(2, 7)}`;

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function getSvgAspect() {
    const svg = container.querySelector(".bpmn-svg");
    if (!svg) return W / H;
    const r = svg.getBoundingClientRect();
    if (r.width > 40 && r.height > 40) return r.width / r.height;
    return W / H;
  }

  /* Vista base 100 %: encaja exactamente todo el diagrama (0..W, 0..H) en el aspecto real del contenedor */
  function getFullFitView() {
    const aspect = getSvgAspect();
    const diagAspect = W / H;
    let vw, vh;
    if (diagAspect >= aspect) {
      vw = W + 24;
      vh = vw / aspect;
    } else {
      vh = H + 20;
      vw = vh * aspect;
    }
    return {
      x: (W - vw) / 2,
      y: (H - vh) / 2,
      w: vw,
      h: vh
    };
  }

  /* Calcula vista centrada en un rango horizontal [x1, x2] manteniendo TODOS los carriles alineados verticalmente
   * y limitando el zoom máximo (maxZoom ~ 1.32x) para que jamás se vea exagerado ni desalineado */
  function getZoneFitView(x1, x2, maxZoom = 1.32) {
    const aspect = getSvgAspect();
    const base = getFullFitView();

    // Altura mínima igual a H (1170): los 6 carriles siempre se ven completos de arriba a abajo
    const targetSpanW = (x2 - x1) + HEADER_W + 180;
    const minAllowedW = base.w / maxZoom;
    let vw = Math.max(minAllowedW, Math.min(base.w, targetSpanW));
    let vh = vw / aspect;

    // Si la pantalla es muy ancha y vh quedara menor que H, garantizamos vh >= H para no cortar ningún carril
    if (vh < H + 16) {
      vh = H + 16;
      vw = vh * aspect;
    }

    // Centramos el punto medio [x1..x2] en el espacio libre a la derecha de la cabecera fija (HEADER_W..vw)
    const cx = (x1 + x2) / 2;
    const usableCenterOffset = HEADER_W + (vw - HEADER_W) / 2;
    let vx = cx - usableCenterOffset;

    // Permitimos un margen suave en los extremos para que la etapa 1 y la etapa 4 también queden bien centradas
    // (las bandas de los carriles se extienden para que nunca aparezca un hueco vacío)
    const maxOverhang = vw * 0.34;
    vx = Math.max(-maxOverhang, Math.min(W - vw + maxOverhang, vx));

    const vy = (H - vh) / 2;
    return { x: vx, y: vy, w: vw, h: vh };
  }

  function buildShell() {
  const viewButtons = Object.entries(diagram.views || {})
      .map(
        ([k, v], idx) =>
          `<button type="button" class="bpmn-pill" data-zone="${k}" aria-pressed="${idx === 0}">${v.label}</button>`
      )
      .join("");

    const filters = diagram.filters || (diagram.id === "master"
      ? [
          { id: "all", label: "Todo" },
          { id: "activo", label: "Solo Activo" },
          { id: "colaborador", label: "Solo Colaborador" }
        ]
      : null);

    const filterGroupHtml = filters
      ? `<div class="bpmn-toolbar-group" role="group" aria-label="Filtrar variante">
          ${filters
            .map(
              (f, idx) =>
                `<button type="button" class="bpmn-pill is-subtle" data-circuit="${f.id}" aria-pressed="${idx === 0}">${f.label}</button>`
            )
            .join("")}
        </div>`
      : "";

    const wtOptions = (diagram.walkthroughs || [])
      .map((w) => `<option value="${w.id}">${w.label}</option>`)
      .join("");

    container.innerHTML = `
      <div class="bpmn-shell">
        <div class="bpmn-toolbar">
          <div class="bpmn-toolbar-group" role="group" aria-label="Enfocar tramo del flujo">
            ${viewButtons}
          </div>
          ${filterGroupHtml}
          <div class="bpmn-zoom" role="group" aria-label="Control de zoom">
            <button type="button" class="bpmn-zbtn" data-zoom="out" title="Alejar">−</button>
            <output class="bpmn-zout">100%</output>
            <button type="button" class="bpmn-zbtn" data-zoom="in" title="Acercar">+</button>
            <button type="button" class="bpmn-zbtn bpmn-zfit" data-zoom="fit" title="Ajustar todo">Ajustar</button>
          </div>
        </div>

        ${
          wtOptions
            ? `
        <div class="bpmn-walkbar" role="region" aria-label="Recorrido guiado paso a paso">
          <label class="walk-label" for="${uid}-wt">Recorrer flujo:</label>
          <select id="${uid}-wt" class="walk-select">${wtOptions}</select>
          <div class="walk-controls">
            <button type="button" class="walk-btn walk-btn-primary" data-wt="play">▶ Reproducir</button>
            <button type="button" class="walk-btn" data-wt="prev" title="Paso anterior">◀</button>
            <button type="button" class="walk-btn" data-wt="next" title="Paso siguiente">▶</button>
            <button type="button" class="walk-btn" data-wt="reset" title="Limpiar recorrido">Reiniciar</button>
          </div>
          <span class="walk-status" id="${uid}-wt-status">Listo para recorrer de Inicio a Fin</span>
        </div>`
            : ""
        }

        <div class="bpmn-canvas-wrap">
          <svg class="bpmn-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${diagram.title}">
            <defs>
              <clipPath id="${uid}-flow-clip">
                <rect class="flow-clip-rect" x="${HEADER_W}" y="-200" width="${W + 1600}" height="${H + 400}"/>
              </clipPath>
              <marker id="${uid}-arr" markerWidth="13" markerHeight="13" refX="11" refY="6" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M2 2 L11 6 L2 10" fill="none" stroke="var(--edge-default)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              </marker>
              <marker id="${uid}-arr-yes" markerWidth="13" markerHeight="13" refX="11" refY="6" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M2 2 L11 6 L2 10" fill="none" stroke="var(--edge-yes)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              </marker>
              <marker id="${uid}-arr-no" markerWidth="13" markerHeight="13" refX="11" refY="6" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M2 2 L11 6 L2 10" fill="none" stroke="var(--edge-no)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
              </marker>
              <marker id="${uid}-arr-active" markerWidth="13" markerHeight="13" refX="11" refY="6" orient="auto" markerUnits="userSpaceOnUse">
                <path d="M2 2 L11 6 L2 10" fill="none" stroke="var(--edge-active)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              </marker>
            </defs>
            <g class="bpmn-lane-bands"></g>
            <g class="bpmn-flow-viewport" clip-path="url(#${uid}-flow-clip)">
              <g class="bpmn-zone-spotlight"></g>
              <g class="bpmn-edges"></g>
              <g class="bpmn-nodes"></g>
            </g>
            <g class="bpmn-lane-headers"></g>
          </svg>
        </div>

        <div class="bpmn-legend" aria-label="Simbología BPMN">
          <span class="sym"><i class="sym-start"></i>Inicio</span>
          <span class="sym"><i class="sym-task"></i>Actividad</span>
          <span class="sym"><i class="sym-sub"></i>Subproceso (Web App)</span>
          <span class="sym"><i class="sym-dec"></i>Decisión (Sí / No)</span>
          <span class="sym"><i class="sym-doc"></i>Documento / PDF</span>
          <span class="sym"><i class="sym-db"></i>Base de datos (Sheets)</span>
          <span class="sym"><i class="sym-end"></i>Fin</span>
        </div>
      </div>
    `;
  }

  function renderSvg() {
    const svg = container.querySelector(".bpmn-svg");
    const bandsG = svg.querySelector(".bpmn-lane-bands");
    const headersG = svg.querySelector(".bpmn-lane-headers");
    const edgesG = svg.querySelector(".bpmn-edges");
    const nodesG = svg.querySelector(".bpmn-nodes");

    /* Fondo opaco bajo las cabeceras fijas para que el flujo pase limpio por detrás al mover horizontalmente */
    el("rect", {
      x: 0, y: 0, width: HEADER_W, height: H,
      fill: "var(--canvas-bg)"
    }, headersG);

    /* 1. Carriles horizontales: bandas extendidas + cabeceras fijas a la izquierda */
    diagram.lanes.forEach((lane) => {
      el("rect", {
        class: "lane-band-rect",
        x: -1500, y: lane.y, width: W + 3000, height: lane.h, rx: 0,
        fill: lane.color, "fill-opacity": "0.055",
        stroke: lane.color, "stroke-opacity": "0.24", "stroke-width": 1.4
      }, bandsG);

      const hg = el("g", { class: "bpmn-lane-head", "data-lane": lane.id }, headersG);
      el("rect", {
        x: 12, y: lane.y, width: HEADER_W - 20, height: lane.h, rx: 13,
        fill: "var(--node-bg)",
        stroke: lane.color, "stroke-opacity": "0.45", "stroke-width": 1.6
      }, hg);
      el("rect", {
        x: 12, y: lane.y, width: HEADER_W - 20, height: lane.h, rx: 13,
        fill: lane.color, "fill-opacity": "0.12"
      }, hg);
      el("rect", {
        x: 12, y: lane.y + 12, width: 6, height: lane.h - 24, rx: 3,
        fill: lane.color
      }, hg);

      const words = lane.label.split(" / ");
      const baseY = lane.y + lane.h / 2 - (words.length > 1 ? 14 : 6);
      words.forEach((part, idx) => {
        const t = el("text", {
          x: 106, y: baseY + idx * 22,
          class: "lane-title", "text-anchor": "middle", fill: lane.color
        }, hg);
        t.textContent = idx === 0 && words.length > 1 ? part + " /" : part;
      });

      const capWords = wrapText(lane.caption, 20);
      capWords.forEach((line, idx) => {
        const c = el("text", {
          x: 106, y: baseY + words.length * 22 + 12 + idx * 16,
          class: "lane-caption", "text-anchor": "middle"
        }, hg);
        c.textContent = line;
      });
    });

    /* 2. Conectores ortogonales */
    diagram.edges.forEach((edge) => {
      const g = el("g", {
        class: `bpmn-edge-group ${edge.kind || ""}`,
        "data-edge": edge.id,
        "data-circuit": edge.circuit || "both",
        "data-zone": edge.zone || "all"
      }, edgesG);

      const d = edge.pts.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
      let marker = `url(#${uid}-arr)`;
      if (edge.kind === "yes") marker = `url(#${uid}-arr-yes)`;
      else if (edge.kind === "no") marker = `url(#${uid}-arr-no)`;

      el("path", {
        d,
        class: `bpmn-edge ${edge.kind || ""}`,
        "marker-end": marker
      }, g);

      if (edge.label && edge.labelAt) {
        const txt = el("text", {
          x: edge.labelAt[0],
          y: edge.labelAt[1],
          class: "bpmn-edge-label"
        }, g);
        txt.textContent = edge.label;
      }
    });

    /* 3. Nodos BPMN */
    diagram.nodes.forEach((n) => {
      const lane = laneById[n.lane] || { color: "#1b5e4a" };
      const g = el("g", {
        class: `bpmn-node type-${n.type}`,
        "data-node": n.id,
        "data-circuit": n.circuit || "both",
        "data-zone": n.zone || "all",
        role: "button",
        tabindex: "0",
        "aria-label": `${n.lines.join(" ")} (${n.actor})`
      }, nodesG);

      const x0 = n.x - n.w / 2;
      const y0 = n.y - n.h / 2;

      if (n.type === "start") {
        el("circle", { cx: n.x, cy: n.y, r: n.w / 2, class: "node-shape node-start" }, g);
        el("circle", {
          cx: n.x, cy: n.y, r: n.w / 2 - 6,
          fill: "none", stroke: "#1b5e4a", "stroke-width": 1.6, "stroke-opacity": "0.5"
        }, g);
      } else if (n.type === "end") {
        el("circle", { cx: n.x, cy: n.y, r: n.w / 2, class: "node-shape node-end" }, g);
      } else if (n.type === "decision") {
        const d = `M${n.x} ${y0} L${x0 + n.w} ${n.y} L${n.x} ${y0 + n.h} L${x0} ${n.y} Z`;
        el("path", { d, class: "node-shape node-decision" }, g);
      } else if (n.type === "doc") {
        const wave = 11;
        const d = `M${x0} ${y0 + 10} Q${x0} ${y0} ${x0 + 10} ${y0} L${x0 + n.w - 10} ${y0} Q${x0 + n.w} ${y0} ${x0 + n.w} ${y0 + 10} L${x0 + n.w} ${y0 + n.h - wave} Q${x0 + n.w * 0.75} ${y0 + n.h - wave * 2.1} ${x0 + n.w * 0.5} ${y0 + n.h - wave} T${x0} ${y0 + n.h - wave} Z`;
        el("path", { d, class: "node-shape node-doc", stroke: lane.color }, g);
      } else if (n.type === "db") {
        const ry = 12;
        el("path", {
          d: `M${x0} ${y0 + ry} L${x0} ${y0 + n.h - ry} A${n.w / 2} ${ry} 0 0 0 ${x0 + n.w} ${y0 + n.h - ry} L${x0 + n.w} ${y0 + ry} Z`,
          class: "node-shape node-db", stroke: lane.color
        }, g);
        el("ellipse", {
          cx: n.x, cy: y0 + ry, rx: n.w / 2, ry,
          class: "node-db-top", stroke: lane.color
        }, g);
      } else {
        el("rect", {
          x: x0, y: y0, width: n.w, height: n.h, rx: 12,
          class: "node-shape node-task", stroke: lane.color
        }, g);
        el("rect", {
          x: x0 + 1, y: y0 + 1, width: n.w - 2, height: 7, rx: 4,
          fill: lane.color, "fill-opacity": "0.85"
        }, g);
        if (n.type === "subprocess") {
          el("rect", {
            x: n.x - 9, y: y0 + n.h - 19, width: 18, height: 15, rx: 3,
            fill: "var(--node-bg)", stroke: lane.color, "stroke-width": 1.6
          }, g);
          el("path", {
            d: `M${n.x - 4} ${y0 + n.h - 11.5} H${n.x + 4} M${n.x} ${y0 + n.h - 15.5} V${y0 + n.h - 7.5}`,
            stroke: lane.color, "stroke-width": 1.8, "stroke-linecap": "round"
          }, g);
        }
      }

      if (n.badge) {
        const bw = Math.max(70, n.badge.length * 7.2 + 16);
        el("rect", {
          x: n.x - bw / 2, y: y0 - 12, width: bw, height: 21, rx: 10,
          fill: lane.color, class: "node-badge-bg"
        }, g);
        const bt = el("text", {
          x: n.x, y: y0 + 2,
          class: "node-badge-text", "text-anchor": "middle"
        }, g);
        bt.textContent = n.badge;
      }

      const lineH = 21;
      const yOffset = n.type === "subprocess" ? -4 : n.type === "db" ? 6 : 0;
      const startY = n.y + yOffset - ((n.lines.length - 1) * lineH) / 2 + 6;
      n.lines.forEach((line, idx) => {
        const t = el("text", {
          x: n.x,
          y: startY + idx * lineH,
          class: `node-text ${n.type === "start" || n.type === "end" ? "is-terminal" : ""}`,
          "text-anchor": "middle"
        }, g);
        t.textContent = line;
      });

      const title = el("title", {}, g);
      title.textContent = `${n.lines.join(" ")} — ${n.summary}`;

      g.addEventListener("click", (ev) => {
        ev.stopPropagation();
        selectNode(n.id);
      });
      g.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          selectNode(n.id);
        }
      });
    });
  }

  function wrapText(str, maxLen) {
    const words = str.split(" ");
    const out = [];
    let cur = "";
    words.forEach((w) => {
      if ((cur + " " + w).trim().length > maxLen && cur) {
        out.push(cur);
        cur = w;
      } else {
        cur = (cur + " " + w).trim();
      }
    });
    if (cur) out.push(cur);
    return out;
  }

  function applyViewBox() {
    const svg = container.querySelector(".bpmn-svg");
    if (!svg) return;
    const { x, y, w, h } = state.view;
    svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);

    /* Mantener cabeceras de carril ancladas al borde izquierdo visible */
    const headersG = svg.querySelector(".bpmn-lane-headers");
    if (headersG) {
      headersG.setAttribute("transform", `translate(${x}, 0)`);
    }
    const clipRect = svg.querySelector(".flow-clip-rect");
    if (clipRect) {
      clipRect.setAttribute("x", String(x + HEADER_W));
      clipRect.setAttribute("width", String(W + Math.abs(x) + w + 1200));
    }

    const base = getFullFitView();
    const pct = Math.round((base.w / w) * 100);
    const zout = container.querySelector(".bpmn-zout");
    if (zout) zout.textContent = `${pct}%`;
  }

  function animateToView(target, duration = 280) {
    if (state.animId) {
      cancelAnimationFrame(state.animId);
      state.animId = null;
    }
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || duration <= 0) {
      state.view = { ...target };
      applyViewBox();
      return;
    }
    const from = { ...state.view };
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      state.view = {
        x: from.x + (target.x - from.x) * ease,
        y: from.y + (target.y - from.y) * ease,
        w: from.w + (target.w - from.w) * ease,
        h: from.h + (target.h - from.h) * ease
      };
      applyViewBox();
      if (p < 1) {
        state.animId = requestAnimationFrame(step);
      } else {
        state.animId = null;
      }
    };
    state.animId = requestAnimationFrame(step);
  }

  function renderZoneSpotlight(zoneKey) {
    const spotG = container.querySelector(".bpmn-zone-spotlight");
    if (!spotG) return;
    spotG.innerHTML = "";
    const z = diagram.views?.[zoneKey];
    if (!z || z.mode !== "zone") return;

    const pad = 16;
    const rx = z.x1 - pad;
    const rw = (z.x2 - z.x1) + pad * 2;
    el("rect", {
      x: rx, y: 12, width: rw, height: H - 24, rx: 18,
      class: "zone-spotlight-rect"
    }, spotG);

    if (z.title) {
      const bw = Math.min(rw - 24, z.title.length * 8.6 + 34);
      el("rect", {
        x: rx + (rw - bw) / 2, y: 0, width: bw, height: 26, rx: 13,
        class: "zone-spotlight-pill"
      }, spotG);
      const t = el("text", {
        x: rx + rw / 2, y: 17,
        class: "zone-spotlight-text", "text-anchor": "middle"
      }, spotG);
      t.textContent = z.title;
    }
  }

  function updateVisibilityFilters() {
    const svg = container.querySelector(".bpmn-svg");
    if (!svg) return;
    if (state.stepIndex >= 0) return; // Durante un recorrido manda el filtro del recorrido

    svg.querySelectorAll(".bpmn-node, .bpmn-edge-group").forEach((item) => {
      const c = item.dataset.circuit || "both";
      const z = item.dataset.zone || "all";
      const circuitMatch = state.circuit === "all" || c === "both" || c === state.circuit;
      const zoneMatch = state.activeZone === "all" || z === state.activeZone;
      item.classList.toggle("is-dimmed", !(circuitMatch && zoneMatch));
      item.classList.toggle("is-zone-focus", state.activeZone !== "all" && z === state.activeZone && circuitMatch);
    });
  }

  function activateZone(zoneKey, animate = true) {
    const z = diagram.views?.[zoneKey] || diagram.views?.all;
    state.activeZone = z?.mode === "zone" ? zoneKey : "all";

    container.querySelectorAll("[data-zone]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.zone === zoneKey));
    });

    renderZoneSpotlight(state.activeZone);
    updateVisibilityFilters();

    const target = state.activeZone === "all"
      ? getFullFitView()
      : getZoneFitView(z.x1, z.x2, 1.32);

    animateToView(target, animate ? 300 : 0);
  }

  /* Durante la reproducción mantenemos una vista panorámica amplia (100 % a 112 % máximo, jamás un acercamiento brusco).
   * Solo deslizamos suavemente en horizontal si el nodo quedara cerca de los bordes. */
  function panComfortablyToNode(nodeId) {
    const n = byId[nodeId];
    if (!n) return;
    const aspect = getSvgAspect();
    const base = getFullFitView();

    // Si el usuario estaba demasiado cerca (> 118 %), abrimos la cámara a 112 % panorámico para ver bien todo el flujo
    let vw = state.view.w;
    const minPanoramicW = base.w / 1.12;
    if (vw < minPanoramicW) {
      vw = minPanoramicW;
    }
    const vh = vw / aspect;
    const vy = (H - vh) / 2; // Siempre todos los carriles centrados verticalmente (0 saltos arriba/abajo)

    let vx = state.view.x;
    if (vw >= base.w * 0.98) {
      vx = base.x;
    } else {
      const leftSafe = vx + HEADER_W + 140;
      const rightSafe = vx + vw - 160;
      if (n.x < leftSafe) {
        vx = n.x - (HEADER_W + 180);
      } else if (n.x > rightSafe) {
        vx = n.x - (vw - 220);
      }
      const maxOver = vw * 0.14;
      vx = Math.max(-maxOver, Math.min(W - vw + maxOver, vx));
    }

    animateToView({ x: vx, y: vy, w: vw, h: vh }, 280);
  }

  function zoomBy(factor, cx = null, cy = null) {
    const aspect = getSvgAspect();
    const base = getFullFitView();
    const minW = base.w / 2.4; // Máximo 240 % manual
    const maxW = base.w * 1.08;
    const newW = Math.max(minW, Math.min(maxW, state.view.w * factor));
    const newH = newW / aspect;

    const px = cx !== null ? cx : state.view.x + state.view.w / 2;
    const py = cy !== null ? cy : state.view.y + state.view.h / 2;
    const rx = (px - state.view.x) / state.view.w;
    const ry = (py - state.view.y) / state.view.h;

    const overX = newW * 0.2;
    const overY = Math.max(40, (newH - H) / 2 + 40);
    state.view = {
      x: Math.max(-overX, Math.min(W - newW + overX, px - newW * rx)),
      y: newH >= H ? (H - newH) / 2 : Math.max(-overY, Math.min(H - newH + overY, py - newH * ry)),
      w: newW,
      h: newH
    };
    applyViewBox();
  }

  function setCircuit(mode) {
    state.circuit = mode;
    container.querySelectorAll("button[data-circuit]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.circuit === mode));
    });
    updateVisibilityFilters();
  }

  function clearWalkthroughVisuals() {
    const svg = container.querySelector(".bpmn-svg");
    svg.querySelectorAll(".is-visited, .is-current-step, .is-edge-active").forEach((x) => {
      x.classList.remove("is-visited", "is-current-step", "is-edge-active");
    });
    svg.querySelectorAll(".bpmn-edge").forEach((p) => {
      const group = p.closest(".bpmn-edge-group");
      let m = `url(#${uid}-arr)`;
      if (group?.classList.contains("yes")) m = `url(#${uid}-arr-yes)`;
      else if (group?.classList.contains("no")) m = `url(#${uid}-arr-no)`;
      p.setAttribute("marker-end", m);
    });
  }

  function selectNode(nodeId, stepNote = null) {
    const n = byId[nodeId];
    if (!n) return;
    state.selectedId = nodeId;
    const svg = container.querySelector(".bpmn-svg");
    svg.querySelectorAll(".bpmn-node").forEach((elN) => {
      elN.classList.toggle("is-selected", elN.dataset.node === nodeId);
    });
    if (typeof onSelectNode === "function") {
      onSelectNode(n, laneById[n.lane], stepNote);
    }
  }

  function clearSelection() {
    state.selectedId = null;
    const svg = container.querySelector(".bpmn-svg");
    svg.querySelectorAll(".bpmn-node.is-selected").forEach((elN) => {
      elN.classList.remove("is-selected");
    });
    if (typeof onClearSelection === "function") {
      onClearSelection();
    }
  }

  function applyStep(idx) {
    const wt = state.walkthrough;
    if (!wt || idx < 0 || idx >= wt.steps.length) return;
    state.stepIndex = idx;

    // Al recorrer un flujo quitamos cualquier recorte por tramo para que se vea todo el recorrido limpio
    if (state.activeZone !== "all") {
      state.activeZone = "all";
      renderZoneSpotlight("all");
      container.querySelectorAll("[data-zone]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.zone === "all"))
      );
    }

    clearWalkthroughVisuals();
    const svg = container.querySelector(".bpmn-svg");
    const visitedNodes = new Set();
    const visitedEdges = new Set();

    for (let i = 0; i <= idx; i++) {
      visitedNodes.add(wt.steps[i].node);
      if (wt.steps[i].edge) visitedEdges.add(wt.steps[i].edge);
    }

    svg.querySelectorAll(".bpmn-node").forEach((elN) => {
      const id = elN.dataset.node;
      elN.classList.remove("is-zone-focus");
      elN.classList.toggle("is-dimmed", !visitedNodes.has(id));
      elN.classList.toggle("is-visited", visitedNodes.has(id));
      elN.classList.toggle("is-current-step", id === wt.steps[idx].node);
    });

    svg.querySelectorAll(".bpmn-edge-group").forEach((elE) => {
      const id = elE.dataset.edge;
      const active = visitedEdges.has(id);
      elE.classList.remove("is-zone-focus");
      elE.classList.toggle("is-dimmed", !active);
      elE.classList.toggle("is-edge-active", active);
      const path = elE.querySelector(".bpmn-edge");
      if (active && path) path.setAttribute("marker-end", `url(#${uid}-arr-active)`);
    });

    const cur = wt.steps[idx];
    const status = container.querySelector(`#${uid}-wt-status`);
    if (status) {
      status.textContent = `Paso ${idx + 1} de ${wt.steps.length}: ${byId[cur.node]?.lines.join(" ") || ""}`;
    }

    selectNode(cur.node, `Paso ${idx + 1} de ${wt.steps.length} · ${cur.note}`);
    // Esperar un frame por si el panel lateral se abrió y cambió el ancho del SVG
    requestAnimationFrame(() => panComfortablyToNode(cur.node));
  }

  function stopPlay() {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
    const playBtn = container.querySelector('[data-wt="play"]');
    if (playBtn) playBtn.textContent = "▶ Reproducir";
  }

  function resetWalkthrough() {
    stopPlay();
    state.stepIndex = -1;
    clearWalkthroughVisuals();
    clearSelection();
    const status = container.querySelector(`#${uid}-wt-status`);
    if (status) status.textContent = "Listo para recorrer de Inicio a Fin";
    requestAnimationFrame(() => activateZone("all", true));
  }

  function refreshCurrentFit() {
    if (state.dragging) return;
    if (state.stepIndex >= 0) {
      const cur = state.walkthrough?.steps?.[state.stepIndex];
      if (cur) panComfortablyToNode(cur.node);
    } else {
      activateZone(state.activeZone, false);
    }
  }

  function bindEvents() {
    const svg = container.querySelector(".bpmn-svg");

    /* Botones de tramo (Flujo completo + 4 etapas centradas y reflejadas) */
    container.querySelectorAll("[data-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopPlay();
        if (state.stepIndex >= 0) {
          state.stepIndex = -1;
          clearWalkthroughVisuals();
        }
        const clickedZone = btn.dataset.zone;
        // Si pulsa de nuevo la misma etapa activa, vuelve a Flujo completo
        const nextZone = state.activeZone === clickedZone && clickedZone !== "all" ? "all" : clickedZone;
        activateZone(nextZone, true);
      });
    });

    /* Filtros de circuito */
    container.querySelectorAll("button[data-circuit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopPlay();
        clearWalkthroughVisuals();
        state.stepIndex = -1;
        setCircuit(btn.dataset.circuit);
      });
    });

    /* Controles de zoom */
    container.querySelectorAll("[data-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.zoom;
        if (act === "in") zoomBy(0.84);
        else if (act === "out") zoomBy(1.19);
        else activateZone("all", true);
      });
    });

    /* Rueda de zoom */
    svg.addEventListener("wheel", (ev) => {
      ev.preventDefault();
      const rect = svg.getBoundingClientRect();
      const cx = state.view.x + ((ev.clientX - rect.left) / rect.width) * state.view.w;
      const cy = state.view.y + ((ev.clientY - rect.top) / rect.height) * state.view.h;
      zoomBy(ev.deltaY < 0 ? 0.9 : 1.11, cx, cy);
    }, { passive: false });

    /* Clic en fondo cierra detalle */
    svg.addEventListener("click", (ev) => {
      if (!ev.target.closest(".bpmn-node") && state.stepIndex < 0) {
        clearSelection();
      }
    });

    /* Arrastre (pan) */
    svg.addEventListener("pointerdown", (ev) => {
      if (ev.target.closest(".bpmn-node")) return;
      if (state.animId) {
        cancelAnimationFrame(state.animId);
        state.animId = null;
      }
      state.dragging = true;
      svg.classList.add("is-dragging");
      svg.setPointerCapture(ev.pointerId);
      state.dragStart = { x: ev.clientX, y: ev.clientY, vx: state.view.x, vy: state.view.y };
    });

    svg.addEventListener("pointermove", (ev) => {
      if (!state.dragging || !state.dragStart) return;
      const rect = svg.getBoundingClientRect();
      const dx = ((ev.clientX - state.dragStart.x) / rect.width) * state.view.w;
      const dy = ((ev.clientY - state.dragStart.y) / rect.height) * state.view.h;
      const overX = state.view.w * 0.24;
      const overY = Math.max(40, (state.view.h - H) / 2 + 40);
      state.view.x = Math.max(-overX, Math.min(W - state.view.w + overX, state.dragStart.vx - dx));
      state.view.y = state.view.h >= H ? (H - state.view.h) / 2 : Math.max(-overY, Math.min(H - state.view.h + overY, state.dragStart.vy - dy));
      applyViewBox();
    });

    const endDrag = () => {
      state.dragging = false;
      state.dragStart = null;
      svg.classList.remove("is-dragging");
    };
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);

    /* Reajustar suavemente si cambia el tamaño de ventana o se abre/cierra el panel lateral */
    if (window.ResizeObserver) {
      let lastW = 0;
      state.ro = new ResizeObserver((entries) => {
        const w = Math.round(entries[0]?.contentRect?.width || 0);
        if (w > 40 && Math.abs(w - lastW) > 8) {
          lastW = w;
          refreshCurrentFit();
        }
      });
      state.ro.observe(svg);
    }

    /* Recorrido guiado */
    const wtSelect = container.querySelector(`#${uid}-wt`);
    if (wtSelect && diagram.walkthroughs?.length) {
      state.walkthrough = diagram.walkthroughs[0];
      wtSelect.addEventListener("change", () => {
        stopPlay();
        state.walkthrough = diagram.walkthroughs.find((w) => w.id === wtSelect.value) || diagram.walkthroughs[0];
        applyStep(0);
      });

      container.querySelector('[data-wt="play"]')?.addEventListener("click", (ev) => {
        if (state.timer) {
          stopPlay();
          return;
        }
        if (state.stepIndex < 0 || state.stepIndex >= state.walkthrough.steps.length - 1) {
          applyStep(0);
        } else {
          applyStep(state.stepIndex + 1);
        }
        ev.currentTarget.textContent = "⏸ Pausar";
        state.timer = setInterval(() => {
          if (state.stepIndex < state.walkthrough.steps.length - 1) {
            applyStep(state.stepIndex + 1);
          } else {
            stopPlay();
          }
        }, 2300);
      });

      container.querySelector('[data-wt="next"]')?.addEventListener("click", () => {
        stopPlay();
        const next = state.stepIndex < 0 ? 0 : Math.min(state.walkthrough.steps.length - 1, state.stepIndex + 1);
        applyStep(next);
      });

      container.querySelector('[data-wt="prev"]')?.addEventListener("click", () => {
        stopPlay();
        if (state.stepIndex <= 0) applyStep(0);
        else applyStep(state.stepIndex - 1);
      });

      container.querySelector('[data-wt="reset"]')?.addEventListener("click", resetWalkthrough);
    }
  }

  function destroy() {
    stopPlay();
    if (state.animId) cancelAnimationFrame(state.animId);
    if (state.ro) state.ro.disconnect();
  }

  buildShell();
  renderSvg();
  bindEvents();
  requestAnimationFrame(() => activateZone("all", false));

  return {
    selectNode,
    clearSelection,
    activateZone,
    resetWalkthrough,
    setCircuit,
    refreshCurrentFit,
    destroy,
    onOpenWebApp
  };
};
