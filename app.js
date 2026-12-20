/* ============================================================
   Delhi NCR Metro — Route Visualizer
   ============================================================ */
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ------------------------------------------------------------
     1. Station registry
     ------------------------------------------------------------ */
  const STATIONS = new Map();      // name -> { name, x, y, lines:[] }
  const LINES_BY_ID = new Map();   // id   -> line object

  for (const line of LINES) {
    LINES_BY_ID.set(line.id, line);
    for (const [name, x, y] of line.stations) {
      if (!STATIONS.has(name)) STATIONS.set(name, { name, x, y, lines: [] });
      const s = STATIONS.get(name);
      if (!s.lines.includes(line.id)) s.lines.push(line.id);
    }
  }

  /* ------------------------------------------------------------
     2. Graph
     ------------------------------------------------------------ */
  const adj = new Map();

  function addEdge(a, b, lineId, weight) {
    if (!adj.has(a)) adj.set(a, []);
    adj.get(a).push({ to: b, line: lineId, w: weight });
  }

  for (const line of LINES) {
    const st = line.stations;
    for (let i = 0; i < st.length - 1; i++) {
      const a = st[i][0], b = st[i + 1][0];
      addEdge(a, b, line.id, 1);
      addEdge(b, a, line.id, 1);
    }
  }

  for (const [a, b] of WALKS) {
    addEdge(a, b, "walk", 2);
    addEdge(b, a, "walk", 2);
  }

  const TRANSFER_PENALTY = 2;

  /* ------------------------------------------------------------
     3. Dijkstra (state = station + current line)
     ------------------------------------------------------------ */
  class MinHeap {
    constructor() { this.a = []; }
    push(item) {
      this.a.push(item);
      this._up(this.a.length - 1);
    }
    _up(i) {
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (this.a[p].cost <= this.a[i].cost) break;
        [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
        i = p;
      }
    }
    pop() {
      const top = this.a[0];
      const last = this.a.pop();
      if (this.a.length) { this.a[0] = last; this._down(0); }
      return top;
    }
    _down(i) {
      const n = this.a.length;
      while (true) {
        let l = 2 * i + 1, r = l + 1, m = i;
        if (l < n && this.a[l].cost < this.a[m].cost) m = l;
        if (r < n && this.a[r].cost < this.a[m].cost) m = r;
        if (m === i) break;
        [this.a[m], this.a[i]] = [this.a[i], this.a[m]];
        i = m;
      }
    }
    get size() { return this.a.length; }
  }

  function computeRoute(from, to) {
    const dist = new Map();
    const prev = new Map();
    const heap = new MinHeap();

    for (const l of STATIONS.get(from).lines) {
      const key = from + "::" + l;
      dist.set(key, 0);
      heap.push({ key, cost: 0 });
    }

    let bestKey = null;

    while (heap.size) {
      const { key, cost } = heap.pop();
      if (cost > (dist.get(key) ?? Infinity)) continue;

      const [st, line] = key.split("::");

      if (st === to) { bestKey = key; break; }

      for (const e of adj.get(st) || []) {
        const nk = e.to + "::" + e.line;
        const penalty = e.line === line ? 0 : TRANSFER_PENALTY;
        const nc = cost + e.w + penalty;

        if (nc < (dist.get(nk) ?? Infinity)) {
          dist.set(nk, nc);
          prev.set(nk, key);
          heap.push({ key: nk, cost: nc });
        }
      }
    }

    if (!bestKey) return null;

    const states = [];
    let k = bestKey;
    while (k) { states.push(k); k = prev.get(k); }
    states.reverse();

    const stations = states.map(s => s.split("::")[0]);
    const edgeLines = states.slice(1).map(s => s.split("::")[1]);

    // group into segments
    const segments = [];
    let i = 0;
    while (i < edgeLines.length) {
      let j = i;
      while (j < edgeLines.length && edgeLines[j] === edgeLines[i]) j++;
      segments.push({
        line: edgeLines[i],
        stations: stations.slice(i, j + 1)
      });
      i = j;
    }

    return {
      stations,
      segments,
      hops: stations.length - 1,
      interchanges: Math.max(0, segments.length - 1)
    };
  }

  /* ------------------------------------------------------------
     4. SVG helpers
     ------------------------------------------------------------ */
  function svgEl(tag, attrs = {}) {
    const e = document.createElementNS(SVG_NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  function linePathD(line) {
    return line.stations
      .map(([, x, y], i) => (i === 0 ? "M" : "L") + x + "," + y)
      .join(" ");
  }

  function routePathD(names) {
    return names
      .map((n, i) => {
        const s = STATIONS.get(n);
        return (i === 0 ? "M" : "L") + s.x + "," + s.y;
      })
      .join(" ");
  }

  function lineColor(id) {
    if (id === "walk") return "#9AA5B1";
    return LINES_BY_ID.get(id)?.color || "#888";
  }

  function lineName(id) {
    if (id === "walk") return "Walk link";
    return LINES_BY_ID.get(id)?.name || id;
  }

  /* ------------------------------------------------------------
     5. Build the map
     ------------------------------------------------------------ */
  const map = document.getElementById("map");
  const tooltip = document.getElementById("tooltip");

  let baseLayer, stationLayer, labelLayer, routeLayer, endpointLayer;

  function buildMap() {
    /* defs */
    const defs = svgEl("defs");
    defs.innerHTML = `
      <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
        <feGaussianBlur stdDeviation="10" result="b"/>
        <feMerge>
          <feMergeNode in="b"/>
          <feMergeNode in="b"/>
          <feMergeNode in="b"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
        <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#131c31" stroke-width="1"/>
      </pattern>
    `;
    map.appendChild(defs);

    /* subtle background grid */
    map.appendChild(svgEl("rect", {
      x: 0, y: 0, width: 3000, height: 2000,
      fill: "url(#grid)", opacity: ".5"
    }));

    /* layers */
    baseLayer     = svgEl("g", { id: "base-lines" });
    routeLayer    = svgEl("g", { id: "route-layer" });
    stationLayer  = svgEl("g", { id: "stations" });
    labelLayer    = svgEl("g", { id: "labels" });
    endpointLayer = svgEl("g", { id: "endpoints" });

    map.appendChild(baseLayer);
    map.appendChild(routeLayer);
    map.appendChild(stationLayer);
    map.appendChild(labelLayer);
    map.appendChild(endpointLayer);

    /* base lines */
    for (const line of LINES) {
      baseLayer.appendChild(svgEl("path", {
        d: linePathD(line),
        stroke: line.color,
        class: "base-line",
        "data-line": line.id
      }));
    }

    /* walk links */
    for (const [a, b] of WALKS) {
      const sa = STATIONS.get(a), sb = STATIONS.get(b);
      baseLayer.appendChild(svgEl("line", {
        x1: sa.x, y1: sa.y, x2: sb.x, y2: sb.y,
        class: "walk-link"
      }));
    }

    /* stations + labels */
    for (const [name, s] of STATIONS) {
      const isInterchange = s.lines.length > 1;

      const circle = svgEl("circle", {
        cx: s.x, cy: s.y,
        r: isInterchange ? 7 : 3.6,
        class: "station" + (isInterchange ? " interchange" : ""),
        "data-station": name
      });

      circle.addEventListener("mouseenter", (e) => showTooltip(name, e));
      circle.addEventListener("mousemove", (e) => moveTooltip(e));
      circle.addEventListener("mouseleave", hideTooltip);

      stationLayer.appendChild(circle);

      /* label placement heuristic */
      const pos = labelPosition(name);
      const label = svgEl("text", {
        x: s.x + pos.dx,
        y: s.y + pos.dy,
        "text-anchor": pos.anchor,
        class: "station-label" + (isInterchange ? " key" : ""),
        "data-station": name
      });
      label.textContent = name;
      labelLayer.appendChild(label);
    }
  }

  /* label placement: horizontal lines -> above, vertical -> right */
  function labelPosition(name) {
    const s = STATIONS.get(name);
    let h = 0, v = 0;

    for (const lineId of s.lines) {
      const line = LINES_BY_ID.get(lineId);
      const idx = line.stations.findIndex(st => st[0] === name);
      const prev = line.stations[idx - 1];
      const next = line.stations[idx + 1];

      if (prev && next) {
        const dx = Math.abs(next[1] - prev[1]);
        const dy = Math.abs(next[2] - prev[2]);
        dx > dy ? h++ : v++;
      } else if (prev || next) {
        const o = prev || next;
        const dx = Math.abs(o[1] - s.x);
        const dy = Math.abs(o[2] - s.y);
        dx > dy ? h++ : v++;
      }
    }

    if (h >= v) return { dx: 0, dy: -11, anchor: "middle" };
    return { dx: 11, dy: 4, anchor: "start" };
  }

  /* ------------------------------------------------------------
     6. Route rendering
     ------------------------------------------------------------ */
  function renderRoute(route) {
    routeLayer.innerHTML = "";
    endpointLayer.innerHTML = "";
    map.classList.add("has-route");

    /* highlight stations on route */
    const onRoute = new Set(route.stations);
    stationLayer.querySelectorAll(".station").forEach(c => {
      c.classList.toggle("on-route", onRoute.has(c.dataset.station));
    });
    labelLayer.querySelectorAll(".station-label").forEach(l => {
      l.classList.toggle("on-route", onRoute.has(l.dataset.station));
    });

    let delay = 0;

    route.segments.forEach((seg, idx) => {
      const d = routePathD(seg.stations);
      const color = lineColor(seg.line);
      const style = `animation-delay:${delay}s`;

      if (seg.line === "walk") {
        /* dashed walk link */
        routeLayer.appendChild(svgEl("path", {
          d,
          class: "walk-link",
          "stroke-width": 6
        }));
      } else {
        /* glow */
        const glow = svgEl("path", {
          d,
          stroke: color,
          class: "route-glow",
          style
        });
        routeLayer.appendChild(glow);

        /* core */
        const core = svgEl("path", {
          d,
          stroke: color,
          class: "route-core",
          style
        });
        routeLayer.appendChild(core);

        /* white inner line */
        const inner = svgEl("path", {
          d,
          class: "route-inner",
          style
        });
        routeLayer.appendChild(inner);

        /* animated flow */
        const flow = svgEl("path", {
          d,
          class: "route-flow",
          style
        });
        routeLayer.appendChild(flow);
      }

      delay += 0.18;
    });

    /* endpoints */
    addEndpoint(route.stations[0], lineColor(route.segments[0].line));
    addEndpoint(
      route.stations[route.stations.length - 1],
      lineColor(route.segments[route.segments.length - 1].line)
    );
  }

  function addEndpoint(name, color) {
    const s = STATIONS.get(name);

    const r1 = svgEl("circle", {
      cx: s.x, cy: s.y, r: 12,
      stroke: color, class: "endpoint-ring"
    });
    const r2 = svgEl("circle", {
      cx: s.x, cy: s.y, r: 12,
      stroke: color, class: "endpoint-ring d2"
    });
    const dot = svgEl("circle", {
      cx: s.x, cy: s.y, r: 7,
      class: "endpoint-dot"
    });

    endpointLayer.appendChild(r1);
    endpointLayer.appendChild(r2);
    endpointLayer.appendChild(dot);
  }

  function clearRoute() {
    routeLayer.innerHTML = "";
    endpointLayer.innerHTML = "";
    map.classList.remove("has-route");

    stationLayer.querySelectorAll(".station").forEach(c => c.classList.remove("on-route"));
    labelLayer.querySelectorAll(".station-label").forEach(l => l.classList.remove("on-route"));

    document.getElementById("result").innerHTML = emptyStateHTML();
  }

  /* ------------------------------------------------------------
     7. Summary panel
     ------------------------------------------------------------ */
  function emptyStateHTML() {
    return `
      <div class="empty-state">
        Pick a <b>start</b> and <b>destination</b> station to see the
        glowing route on the map.
      </div>
    `;
  }

  function estimateFare(km) {
    if (km <= 2) return 10;
    if (km <= 5) return 20;
    if (km <= 12) return 30;
    if (km <= 21) return 40;
    if (km <= 32) return 50;
    return 60;
  }

  function renderSummary(route, from, to) {
    const km = Math.max(1, route.hops * 1.2);
    const minutes = Math.round(route.hops * 2 + route.interchanges * 3);
    const fare = estimateFare(km);

    const stepsHTML = route.segments.map(seg => {
      const stops = seg.stations.length - 1;
      const color = lineColor(seg.line);
      return `
        <div class="step">
          <span class="swatch" style="background:${color}"></span>
          <span class="name">${lineName(seg.line)}</span>
          <span class="stops">${stops} stop${stops > 1 ? "s" : ""}</span>
        </div>
      `;
    }).join("");

    document.getElementById("result").innerHTML = `
      <div class="route-head">
        <div class="pair">
          ${from} <span class="arrow">→</span> ${to}
        </div>
        <div style="color:var(--muted);font-size:12px">
          ${route.interchanges} interchange${route.interchanges === 1 ? "" : "s"} ·
          approx ₹${fare}
        </div>
      </div>

      <div class="stats">
        <div class="stat"><b>${route.stations.length}</b><span>Stations</span></div>
        <div class="stat"><b>${route.interchanges}</b><span>Changes</span></div>
        <div class="stat"><b>~${minutes}</b><span>Minutes</span></div>
      </div>

      <div class="steps">${stepsHTML}</div>
    `;
  }

  /* ------------------------------------------------------------
     8. View (zoom / pan)
     ------------------------------------------------------------ */
  const view = { cx: 1500, cy: 1000, w: 3000 };
  const MIN_W = 250;
  const MAX_W = 8000;

  function applyView() {
    const rect = map.getBoundingClientRect();
    const aspect = rect.width / rect.height || 1.5;
    const h = view.w / aspect;
    map.setAttribute(
      "viewBox",
      `${view.cx - view.w / 2} ${view.cy - h / 2} ${view.w} ${h}`
    );
    map.classList.toggle("zoomed", view.w < 1500);
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function zoomAt(px, py, factor) {
    const rect = map.getBoundingClientRect();
    const aspect = rect.width / rect.height || 1.5;
    const h = view.w / aspect;

    const x0 = view.cx - view.w / 2;
    const y0 = view.cy - h / 2;

    const newW = clamp(view.w * factor, MIN_W, MAX_W);
    const k = newW / view.w;

    const newX = px - (px - x0) * k;
    const newY = py - (py - y0) * k;

    view.w = newW;
    view.cx = newX + newW / 2;
    view.cy = newY + (h * k) / 2;

    applyView();
  }

  function screenToWorld(clientX, clientY) {
    const pt = map.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    return pt.matrixTransform(map.getScreenCTM().inverse());
  }

  /* --- mouse / pointer --- */
  let dragging = false;
  let last = null;
  let dragDist = 0;

  map.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragging = true;
    dragDist = 0;
    last = { x: e.clientX, y: e.clientY };
    map.classList.add("grabbing");
    map.setPointerCapture(e.pointerId);
  });

  map.addEventListener("pointermove", (e) => {
    if (!dragging) return;

    const dx = e.clientX - last.x;
    const dy = e.clientY - last.y;
    dragDist += Math.abs(dx) + Math.abs(dy);
    last = { x: e.clientX, y: e.clientY };

    const rect = map.getBoundingClientRect();
    const scale = view.w / rect.width;

    view.cx -= dx * scale;
    view.cy -= dy * scale;
    applyView();
  });

  map.addEventListener("pointerup", (e) => {
    dragging = false;
    map.classList.remove("grabbing");
    try { map.releasePointerCapture(e.pointerId); } catch (_) {}
  });

  map.addEventListener("pointercancel", () => {
    dragging = false;
    map.classList.remove("grabbing");
  });

  map.addEventListener("wheel", (e) => {
    e.preventDefault();
    const p = screenToWorld(e.clientX, e.clientY);
    const factor = Math.exp(e.deltaY * 0.0014);
    zoomAt(p.x, p.y, factor);
  }, { passive: false });

  /* --- pinch --- */
  const pointers = new Map();
  let pinch = null;

  map.addEventListener("pointerdown", (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      dragging = false;
      const [a, b] = [...pointers.values()];
      pinch = {
        dist: Math.hypot(b.x - a.x, b.y - a.y),
        cx: (a.x + b.x) / 2,
        cy: (a.y + b.y) / 2
      };
    }
  });

  map.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(b.x - a.x, b.y - a.y);
      const cx = (a.x + b.x) / 2;
      const cy = (a.y + b.y) / 2;

      if (pinch.dist > 0) {
        const factor = pinch.dist / dist;
        const p = screenToWorld(cx, cy);
        zoomAt(p.x, p.y, factor);
      }

      pinch = { dist, cx, cy };
    }
  });

  map.addEventListener("pointerup", (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
  });

  map.addEventListener("pointercancel", (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
  });

  /* --- tween --- */
  function tweenView(target, duration = 650) {
    const start = { ...view };
    const t0 = performance.now();

    function frame(t) {
      const p = Math.min(1, (t - t0) / duration);
      const e = 1 - Math.pow(1 - p, 3);

      view.cx = start.cx + (target.cx - start.cx) * e;
      view.cy = start.cy + (target.cy - start.cy) * e;
      view.w  = start.w  + (target.w  - start.w)  * e;

      applyView();
      if (p < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function fitToRoute(route) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;

    for (const n of route.stations) {
      const s = STATIONS.get(n);
      minX = Math.min(minX, s.x);
      minY = Math.min(minY, s.y);
      maxX = Math.max(maxX, s.x);
      maxY = Math.max(maxY, s.y);
    }

    const pad = 140;
    const rect = map.getBoundingClientRect();
    const aspect = rect.width / rect.height || 1.5;

    const w = (maxX - minX) + pad * 2;
    const h = (maxY - minY) + pad * 2;

    const target = {
      cx: (minX + maxX) / 2,
      cy: (minY + maxY) / 2,
      w: Math.max(w, h * aspect, 500)
    };

    tweenView(target);
  }

  function fitMap() {
    tweenView({ cx: 1500, cy: 1000, w: 3100 });
  }

  /* zoom buttons */
  document.querySelectorAll("[data-zoom]").forEach(btn => {
    btn.addEventListener("click", () => {
      const rect = map.getBoundingClientRect();
      const cxp = rect.left + rect.width / 2;
      const cyp = rect.top + rect.height / 2;
      const p = screenToWorld(cxp, cyp);

      if (btn.dataset.zoom === "in") zoomAt(p.x, p.y, 0.75);
      else if (btn.dataset.zoom === "out") zoomAt(p.x, p.y, 1.33);
      else fitMap();
    });
  });

  /* ------------------------------------------------------------
     9. Tooltip
     ------------------------------------------------------------ */
  function showTooltip(name, e) {
    const s = STATIONS.get(name);
    const lines = s.lines.map(id => lineName(id)).join(" · ");

    tooltip.innerHTML = `<b>${name}</b><small>${lines}</small>`;
    tooltip.classList.add("show");
    moveTooltip(e);
  }

  function moveTooltip(e) {
    const rect = map.getBoundingClientRect();
    tooltip.style.left = (e.clientX - rect.left) + "px";
    tooltip.style.top  = (e.clientY - rect.top) + "px";
  }

  function hideTooltip() {
    tooltip.classList.remove("show");
  }

  /* ------------------------------------------------------------
     10. Combobox
     ------------------------------------------------------------ */
  function createCombobox(root, onSelect) {
    const input = root.querySelector("input");
    const list  = root.querySelector(".combo-list");

    let items = [];
    let active = -1;

    function open(filter) {
      const q = filter.trim().toLowerCase();
      items = [...STATIONS.keys()]
        .filter(n => n.toLowerCase().includes(q))
        .sort((a, b) => a.localeCompare(b))
        .slice(0, 80);

      list.innerHTML = "";

      if (!items.length) {
        list.classList.remove("open");
        return;
      }

      items.forEach((name, i) => {
        const li = document.createElement("li");
        li.textContent = name;
        li.addEventListener("mousedown", (e) => {
          e.preventDefault();
          choose(name);
        });
        list.appendChild(li);
      });

      list.classList.add("open");
      active = -1;
    }

    function close() {
      list.classList.remove("open");
      active = -1;
    }

    function choose(name) {
      input.value = name;
      close();
      onSelect(name);
    }

    function highlight() {
      [...list.children].forEach((li, i) =>
        li.classList.toggle("active", i === active)
      );
      const el = list.children[active];
      if (el) el.scrollIntoView({ block: "nearest" });
    }

    input.addEventListener("input", () => open(input.value));
    input.addEventListener("focus", () => open(input.value));
    input.addEventListener("blur", () => setTimeout(close, 120));

    input.addEventListener("keydown", (e) => {
      if (!list.classList.contains("open")) {
        if (e.key === "ArrowDown") open(input.value);
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        active = Math.min(active + 1, items.length - 1);
        highlight();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        active = Math.max(active - 1, 0);
        highlight();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (active >= 0) choose(items[active]);
      } else if (e.key === "Escape") {
        close();
      }
    });

    return {
      setValue(v) { input.value = v; },
      getValue() { return input.value; },
      clear() { input.value = ""; }
    };
  }

  /* ------------------------------------------------------------
     11. Application state
     ------------------------------------------------------------ */
  let fromStation = null;
  let toStation = null;

  const fromCombo = createCombobox(document.getElementById("fromBox"), (v) => {
    fromStation = v;
    updateRoute();
  });

  const toCombo = createCombobox(document.getElementById("toBox"), (v) => {
    toStation = v;
    updateRoute();
  });

  function updateRoute() {
    if (fromStation && toStation && fromStation !== toStation) {
      const route = computeRoute(fromStation, toStation);
      if (route) {
        renderRoute(route);
        renderSummary(route, fromStation, toStation);
        fitToRoute(route);
        return;
      }
    }
    clearRoute();
  }

  /* buttons */
  document.getElementById("swapBtn").addEventListener("click", () => {
    const a = fromCombo.getValue();
    const b = toCombo.getValue();
    fromCombo.setValue(b);
    toCombo.setValue(a);
    fromStation = b || null;
    toStation = a || null;
    updateRoute();
  });

  document.getElementById("clearBtn").addEventListener("click", () => {
    fromCombo.clear();
    toCombo.clear();
    fromStation = null;
    toStation = null;
    clearRoute();
    fitMap();
  });

  document.getElementById("fitBtn").addEventListener("click", fitMap);

  /* click a station on the map to set From / To */
  map.addEventListener("click", (e) => {
    if (dragDist > 6) return;

    const target = e.target.closest("[data-station]");
    if (!target) return;

    const name = target.dataset.station;

    if (!fromStation || (fromStation && toStation)) {
      fromStation = name;
      toStation = null;
      fromCombo.setValue(name);
      toCombo.clear();
    } else {
      toStation = name;
      toCombo.setValue(name);
    }

    updateRoute();
  });

  /* ------------------------------------------------------------
     12. Legend
     ------------------------------------------------------------ */
  function buildLegend() {
    const el = document.getElementById("legend");
    el.innerHTML = LEGEND.map(([color, name]) => `
      <div class="legend-item">
        <span class="line" style="background:${color}"></span>
        <span>${name}</span>
      </div>
    `).join("");
  }

  /* ------------------------------------------------------------
     13. Init
     ------------------------------------------------------------ */
  function init() {
    buildMap();
    buildLegend();
    applyView();
    document.getElementById("result").innerHTML = emptyStateHTML();

    window.addEventListener("resize", applyView);
  }

  init();
})();