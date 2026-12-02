(function () {
  "use strict";

  const AFFILIATION_MAP = new Map(
    (window.XIAN_AFFILIATIONS || []).map((a) => [a.id, a])
  );
  const ZONE_MAP = new Map(
    (window.XIAN_ZONES || []).map((z) => [z.id, z])
  );

  function getAffiliationMeta(id) {
    return AFFILIATION_MAP.get(id) || {
      id: "landmark",
      label: "历史地标",
      shortLabel: "地标",
      color: "#5ca8f5",
      isReligiousOrShrine: false
    };
  }

  function getZoneLabel(zoneId) {
    return ZONE_MAP.get(zoneId)?.label || "";
  }

  const DEFAULT_VIEW = {
    center: [108.9365, 34.2595], // 视觉居于侧边栏右侧的古城全景中心
    zoom: 13.4,
    pitch: 58,
    rotation: -12
  };

  const CALIBRATION_CACHE_KEY = "xian_3d_calibrated_v2";

  let map = null;
  let buildingsLayer = null;
  let satelliteLayer = null;
  let cityWallPolygon = null;
  let cityWallGlow = null;
  let activeAffiliation = "all";
  let activeZone = "all";
  let only3D = false;
  let activeSpotId = null;
  let activeRouteId = null;
  let routePolyline = null;
  let navController = null;
  let navMode = "walking";
  let orbitTimer = null;
  let searchResultMarkers = [];
  const markersById = new Map();

  // DOM 引用
  const els = {
    sidebar: document.getElementById("sidebar"),
    toggleSidebar: document.getElementById("btn-toggle-sidebar"),
    affiliationTabs: document.getElementById("affiliation-tabs"),
    zoneChips: document.getElementById("zone-chips"),
    sidebarLegend: document.getElementById("sidebar-legend"),
    spotsList: document.getElementById("spots-list"),
    searchInput: document.getElementById("search-input"),
    btnSearch: document.getElementById("btn-search"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    routePills: document.getElementById("route-pills"),
    btnClearRoute: document.getElementById("btn-clear-route"),
    detailPanel: document.getElementById("detail-panel"),
    detailContent: document.getElementById("detail-content"),
    btnCloseDetail: document.getElementById("btn-close-detail"),
    btnToggleWall: document.getElementById("btn-toggle-wall"),
    btnToggleBuildings: document.getElementById("btn-toggle-buildings"),
    btnOrbit: document.getElementById("btn-orbit"),
    btnResetView: document.getElementById("btn-reset-view"),
    toast: document.getElementById("toast"),
    navCard: document.getElementById("nav-card"),
    navTitle: document.getElementById("nav-title"),
    navBody: document.getElementById("nav-body"),
    btnCloseNav: document.getElementById("btn-close-nav"),
    btnVrMenu: document.getElementById("btn-vr-menu"),
    vrMenuCount: document.getElementById("vr-menu-count"),
    vrMenuList: document.getElementById("vr-menu-list"),
    vrDropdown: document.getElementById("vr-dropdown"),
    vrModal: document.getElementById("vr-modal"),
    vrModalTitle: document.getElementById("vr-modal-title"),
    vrOpenTab: document.getElementById("vr-open-tab"),
    btnCloseVr: document.getElementById("btn-close-vr"),
    vrIframe: document.getElementById("vr-iframe")
  };

  function showToast(msg, duration = 2800) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, duration);
  }

  function renderNoMapFallback() {
    const container = document.getElementById("map-container");
    if (!container) return;
    const vrSpots = (window.XIAN_SPOTS || []).filter((s) => s.vrUrl);
    container.innerHTML = `
      <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(circle at 50% 35%, #231c15 0%, #0e0c0a 75%);color:#e8dfd1;">
        <div style="max-width:480px;width:100%;padding:24px 26px;border-radius:16px;border:1px solid rgba(212,167,74,0.35);background:rgba(20,17,15,0.92);box-shadow:0 24px 60px rgba(0,0,0,0.65);text-align:center;">
          <div style="font-size:12px;letter-spacing:2px;color:#d4a74a;margin-bottom:8px;">CHANG'AN 3D HERITAGE DEMO</div>
          <h2 style="font-size:20px;margin:0 0 10px;color:#f5dea0;">3D 数字古刹可免 Key 直接体验</h2>
          <p style="font-size:13px;line-height:1.7;color:#b8afa2;margin:0 0 18px;">
            公开演示仓库未内置高德地图私钥，因此城市底图暂未启用。你可以直接点击下方按钮进入 3D 古刹漫游，或在本地复制 <code>js/map-config.example.js</code> 为 <code>js/map-config.js</code> 后填入高德 Key。
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
            ${vrSpots
              .map(
                (spot) =>
                  `<button type="button" class="action-btn btn-vr-highlight" data-fallback-vr="${spot.id}" style="padding:10px 16px;font-size:13px;cursor:pointer;">进入${spot.vrLabel || spot.name}</button>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
    container.querySelectorAll("[data-fallback-vr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const spot = (window.XIAN_SPOTS || []).find((s) => s.id === btn.dataset.fallbackVr);
        if (spot) {
          selectSpot(spot.id, false);
          openVrModal(spot);
        }
      });
    });
  }

  function initMap() {
    if (typeof AMap === "undefined") {
      renderNoMapFallback();
      showToast("未配置高德 Key，已切换为 3D 古刹直达模式", 4200);
      return;
    }

    buildingsLayer = new AMap.Buildings({
      zooms: [12, 20],
      zIndex: 10,
      heightFactor: 1.8,
      opacity: 0.92
    });

    buildingsLayer.setStyle({
      hideWithoutStyle: false,
      areas: [
        {
          color1: "rgba(218, 178, 102, 0.85)",
          color2: "rgba(86, 62, 34, 0.92)",
          path: window.XIAN_CITY_WALL_PATH
        }
      ]
    });

    satelliteLayer = new AMap.TileLayer.Satellite({
      visible: false
    });

    map = new AMap.Map("map-container", {
      viewMode: "3D",
      center: DEFAULT_VIEW.center,
      zoom: DEFAULT_VIEW.zoom,
      pitch: DEFAULT_VIEW.pitch,
      rotation: DEFAULT_VIEW.rotation,
      mapStyle: "amap://styles/darkblue",
      buildingAnimation: true,
      showBuildingBlock: true,
      features: ["bg", "road", "building", "point"],
      layers: [
        AMap.createDefaultLayer(),
        satelliteLayer,
        buildingsLayer
      ]
    });

    // 3D 指南针/倾斜/旋转罗盘 + 比例尺
    map.addControl(
      new AMap.ControlBar({
        position: { right: "18px", top: "94px" },
        showControlButton: true
      })
    );
    map.addControl(new AMap.Scale({ position: { right: "24px", bottom: "20px" } }));

    map.on("zoomchange", syncZoomClass);

    map.on("complete", () => {
      applyCachedCalibration();
      drawCityWall();
      renderSpotMarkers();
      renderLegend();
      renderZoneChips();
      renderAffiliationTabs();
      renderRoutePills();
      renderSpotsList();
      syncZoomClass();
      calibrateSpotsQuietly();
      showToast("已加载西安3D地图：支持按宗教/文化归属与空间区位双维筛选");
    });
  }

  function syncZoomClass() {
    if (!map) return;
    const z = map.getZoom();
    document.body.classList.toggle("zoom-compact", z < 14.3);
  }

  function getViewportAvoidPadding() {
    const isDesktop = window.innerWidth > 900;
    const top = 108;
    const bottom = els.navCard.classList.contains("hidden") ? 60 : 185;
    const left = isDesktop && !els.sidebar.classList.contains("collapsed") ? 415 : 40;
    const right = isDesktop && !els.detailPanel.classList.contains("hidden") ? 400 : 40;
    return [top, bottom, left, right];
  }

  function applyCachedCalibration() {
    try {
      const raw = localStorage.getItem(CALIBRATION_CACHE_KEY);
      if (!raw) return;
      const cache = JSON.parse(raw);
      window.XIAN_SPOTS.forEach((spot) => {
        if (Array.isArray(cache[spot.id]) && cache[spot.id].length === 2) {
          spot.lnglat = cache[spot.id];
        }
      });
    } catch (_) {
      // 忽略缓存读取异常
    }
  }

  function calibrateSpotsQuietly() {
    let cache = {};
    try {
      cache = JSON.parse(localStorage.getItem(CALIBRATION_CACHE_KEY) || "{}");
    } catch (_) {
      cache = {};
    }

    const pending = window.XIAN_SPOTS.filter((s) => !cache[s.id] && s.searchKeyword);
    if (!pending.length) return;

    const ps = new AMap.PlaceSearch({
      city: "西安市",
      citylimit: true,
      pageSize: 3
    });

    let idx = 0;
    function next() {
      if (idx >= pending.length) {
        try {
          localStorage.setItem(CALIBRATION_CACHE_KEY, JSON.stringify(cache));
        } catch (_) {}
        return;
      }
      const spot = pending[idx++];
      ps.search(spot.searchKeyword, (status, result) => {
        if (status === "complete" && result.poiList && result.poiList.pois.length) {
          const poi = result.poiList.pois[0];
          const pos = [poi.location.lng, poi.location.lat];
          const dist = AMap.GeometryUtil.distance(spot.lnglat, pos);
          // 仅当高德匹配点在 1.8km 合理范围内时自动校准，避免同名远郊网点误匹配
          if (dist <= 1800) {
            spot.lnglat = pos;
            cache[spot.id] = pos;
            const marker = markersById.get(spot.id);
            if (marker) marker.setPosition(pos);
            if (activeRouteId && routePolyline) {
              const r = getActiveRoute();
              if (r) {
                const updatedPath = r.spotIds
                  .map((id) => window.XIAN_SPOTS.find((s) => s.id === id))
                  .filter(Boolean)
                  .map((s) => s.lnglat);
                routePolyline.setPath(updatedPath);
              }
            }
            if (activeSpotId === spot.id) {
              renderDetailPanel(spot);
            }
          }
        }
        setTimeout(next, 220);
      });
    }

    setTimeout(next, 600);
  }

  function drawCityWall() {
    const path = window.XIAN_CITY_WALL_PATH;

    cityWallPolygon = new AMap.Polygon({
      path,
      strokeColor: "#f0c978",
      strokeWeight: 3,
      strokeOpacity: 0.9,
      fillColor: "#e5b963",
      fillOpacity: 0.05,
      zIndex: 8
    });

    cityWallGlow = new AMap.Polyline({
      path,
      strokeColor: "#d94e41",
      strokeWeight: 7,
      strokeOpacity: 0.32,
      lineJoin: "round",
      zIndex: 7
    });

    map.add([cityWallGlow, cityWallPolygon]);
  }

  function createMarkerContent(spot, isActive) {
    const div = document.createElement("div");
    div.className = `map-pin aff-${spot.affiliation}${isActive ? " active" : ""}`;
    const vrTag = spot.vrUrl ? '<span class="pin-vr-tag">3D</span>' : "";
    div.innerHTML = `
      <div class="map-pin-label">${spot.name}${vrTag}</div>
      <div class="map-pin-stem"></div>
      <div class="map-pin-base"></div>
    `;
    return div;
  }

  function renderSpotMarkers() {
    markersById.forEach((m) => map.remove(m));
    markersById.clear();

    window.XIAN_SPOTS.forEach((spot) => {
      const marker = new AMap.Marker({
        position: spot.lnglat,
        content: createMarkerContent(spot, spot.id === activeSpotId),
        offset: new AMap.Pixel(0, 0),
        zIndex: spot.vrUrl ? 145 : spot.inWall ? 130 : 120,
        extData: spot
      });

      marker.on("click", () => selectSpot(spot.id, true));
      markersById.set(spot.id, marker);
      map.add(marker);
    });

    syncMarkerVisibility();
  }

  function syncMarkerVisibility() {
    const q = els.searchInput.value.trim().toLowerCase();
    const visibleIds = new Set(getFilteredSpots().map((s) => s.id));

    markersById.forEach((marker, id) => {
      const spot = marker.getExtData();
      const shouldShow =
        visibleIds.has(id) ||
        (activeRouteId && getActiveRoute()?.spotIds.includes(id));

      if (shouldShow) {
        marker.show();
      } else {
        marker.hide();
      }

      marker.setContent(createMarkerContent(spot, id === activeSpotId));
      marker.setzIndex(id === activeSpotId ? 200 : spot.vrUrl ? 145 : spot.inWall ? 130 : 120);
    });

    if (q) {
      els.btnClearSearch.classList.remove("hidden");
    } else {
      els.btnClearSearch.classList.add("hidden");
    }
  }

  function matchesZoneAndQuery(spot) {
    if (activeZone !== "all" && spot.zone !== activeZone) return false;
    if (only3D && !spot.vrUrl) return false;
    const q = els.searchInput.value.trim().toLowerCase();
    if (!q) return true;
    const affLabel = getAffiliationMeta(spot.affiliation).label;
    const zoneLabel = getZoneLabel(spot.zone);
    const haystack = `${spot.name} ${affLabel} ${zoneLabel} ${spot.sect} ${spot.era} ${spot.address} ${spot.summary}`.toLowerCase();
    return haystack.includes(q);
  }

  function getFilteredSpots() {
    return window.XIAN_SPOTS.filter((spot) => {
      if (activeAffiliation !== "all" && spot.affiliation !== activeAffiliation) return false;
      return matchesZoneAndQuery(spot);
    });
  }

  function renderAffiliationTabs() {
    const pool = window.XIAN_SPOTS.filter(matchesZoneAndQuery);
    const counts = { all: pool.length };
    (window.XIAN_AFFILIATIONS || []).forEach((a) => {
      counts[a.id] = 0;
    });
    pool.forEach((s) => {
      if (counts[s.affiliation] !== undefined) counts[s.affiliation] += 1;
    });

    const buttons = [
      `<button class="tab-btn ${activeAffiliation === "all" ? "active" : ""}" data-affiliation="all">
        全部 <span class="count">${counts.all}</span>
      </button>`
    ];

    (window.XIAN_AFFILIATIONS || []).forEach((aff) => {
      buttons.push(`
        <button class="tab-btn ${activeAffiliation === aff.id ? "active" : ""}" data-affiliation="${aff.id}">
          <i class="tab-dot" style="background:${aff.color};"></i>
          ${aff.label} <span class="count">${counts[aff.id] || 0}</span>
        </button>
      `);
    });

    els.affiliationTabs.innerHTML = buttons.join("");
    els.affiliationTabs.querySelectorAll(".tab-btn").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeAffiliation = tab.dataset.affiliation;
        renderAffiliationTabs();
        renderSpotsList();
      });
    });
  }

  function renderZoneChips() {
    const zoneButtons = [
      `<button class="zone-chip ${activeZone === "all" ? "active" : ""}" data-zone="all">全城</button>`
    ];
    (window.XIAN_ZONES || []).forEach((z) => {
      zoneButtons.push(
        `<button class="zone-chip ${activeZone === z.id ? "active" : ""}" data-zone="${z.id}">${z.label}</button>`
      );
    });
    zoneButtons.push(
      `<button class="zone-chip chip-3d ${only3D ? "active" : ""}" data-toggle-3d="1">✦ 仅看3D漫游</button>`
    );

    els.zoneChips.innerHTML = zoneButtons.join("");
    els.zoneChips.querySelectorAll("[data-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeZone = btn.dataset.zone;
        renderZoneChips();
        renderAffiliationTabs();
        renderSpotsList();
      });
    });
    const chip3d = els.zoneChips.querySelector("[data-toggle-3d]");
    if (chip3d) {
      chip3d.addEventListener("click", () => {
        only3D = !only3D;
        renderZoneChips();
        renderAffiliationTabs();
        renderSpotsList();
      });
    }
  }

  function renderLegend() {
    if (!els.sidebarLegend) return;
    const items = (window.XIAN_AFFILIATIONS || []).map(
      (a) =>
        `<span class="legend-item"><i class="dot" style="background:${a.color};box-shadow:0 0 6px ${a.color};"></i>${a.shortLabel}</span>`
    );
    els.sidebarLegend.innerHTML = `${items.join("")}<span class="legend-tip">右键旋转 · Ctrl/左键俯仰</span>`;
  }

  function renderSpotsList() {
    const spots = getFilteredSpots();
    if (!spots.length) {
      els.spotsList.innerHTML = `
        <div style="padding: 24px 12px; text-align: center; color: var(--text-muted); font-size: 13px;">
          当前筛选条件下暂无匹配项，可切换区位/归属，或点击 <strong>“检索”</strong> 调用高德全城 POI 搜索。
        </div>
      `;
      syncMarkerVisibility();
      return;
    }

    els.spotsList.innerHTML = spots
      .map((spot) => {
        const aff = getAffiliationMeta(spot.affiliation);
        const zoneLabel = getZoneLabel(spot.zone);
        return `
      <div class="spot-card ${spot.id === activeSpotId ? "active" : ""}" data-id="${spot.id}">
        <div class="spot-card-top">
          <span class="spot-name">${spot.name}</span>
          <span style="display:flex;gap:4px;align-items:center;">
            ${spot.vrUrl ? '<span class="badge badge-vr">3D实景漫游</span>' : ""}
            <span class="badge badge-${spot.affiliation}">${aff.label}</span>
          </span>
        </div>
        <div class="spot-meta">
          <span>${spot.sect}</span>
          ${zoneLabel ? `<span>· ${zoneLabel}</span>` : ""}
        </div>
        <div class="spot-summary">${spot.summary}</div>
      </div>
    `;
      })
      .join("");

    els.spotsList.querySelectorAll(".spot-card").forEach((card) => {
      card.addEventListener("click", () => {
        selectSpot(card.dataset.id, true);
      });
    });

    syncMarkerVisibility();
  }

  function selectSpot(spotId, flyTo = true) {
    const spot = window.XIAN_SPOTS.find((s) => s.id === spotId);
    if (!spot) return;

    activeSpotId = spotId;
    renderSpotsList();
    renderDetailPanel(spot);

    if (flyTo && map) {
      stopOrbit();
      map.setZoomAndCenter(16.6, spot.lnglat, false, 700);
      map.setPitch(62, false, 700);
    }
  }

  function renderDetailPanel(spot) {
    const aff = getAffiliationMeta(spot.affiliation);
    const zoneLabel = getZoneLabel(spot.zone);
    const highlightsHtml = spot.highlights.map((h) => `<li>${h}</li>`).join("");
    els.detailContent.innerHTML = `
      <div class="detail-header">
        <span class="badge badge-${spot.affiliation}">${aff.label}</span>
        ${zoneLabel ? `<span class="badge badge-zone" style="margin-left:4px;">${zoneLabel}</span>` : ""}
        <h2 class="detail-title">${spot.name}</h2>
        <div class="detail-subtitle">${spot.sect}</div>
        <div class="detail-tags">
          <span class="detail-tag">始建：${spot.era}</span>
          <span class="detail-tag">建议游览：${spot.duration}</span>
        </div>
      </div>

      <div class="detail-block">
        <h3>核心看点</h3>
        <ul style="padding-left: 18px; display: grid; gap: 5px; font-size: 13px; color: #e8e1d5; line-height: 1.6;">
          ${highlightsHtml}
        </ul>
      </div>

      <div class="detail-block">
        <h3>历史渊源</h3>
        <p>${spot.story}</p>
      </div>

      <div class="detail-block detail-info-grid">
        <div><strong>地址：</strong>${spot.address}</div>
        <div><strong>门票参考：</strong>${spot.ticket}</div>
        <div><strong>高德坐标：</strong>${spot.lnglat[0].toFixed(5)}, ${spot.lnglat[1].toFixed(5)}</div>
      </div>

      ${
        spot.vrUrl
          ? `
        <div class="detail-vr-cta">
          <button class="action-btn btn-vr-highlight" id="btn-enter-vr">进入 3D 数字寺院漫游（沉浸体验）</button>
          <button class="action-btn" id="btn-enter-vr-tab" title="在新标签页打开独立3D漫游">新标签页</button>
        </div>
      `
          : ""
      }

      <div class="detail-actions">
        <button class="action-btn primary" id="btn-fly-orbit">3D 环绕俯瞰</button>
        <button class="action-btn" id="btn-walk-from-bell">从钟楼步行路线</button>
        <button class="action-btn" id="btn-drive-from-bell">从钟楼驾车路线</button>
        <button class="action-btn" id="btn-nearby-temples">周边宗教古迹</button>
      </div>
    `;

    els.detailPanel.classList.remove("hidden");
    document.body.classList.add("detail-open");

    if (spot.vrUrl) {
      document.getElementById("btn-enter-vr").addEventListener("click", () => {
        openVrModal(spot);
      });
      document.getElementById("btn-enter-vr-tab").addEventListener("click", () => {
        window.open(spot.vrUrl, "_blank", "noopener,noreferrer");
      });
    }

    document.getElementById("btn-fly-orbit").addEventListener("click", () => {
      if (!map) {
        showToast("城市 3D 环绕视角需配置高德地图 Key 后启用");
        return;
      }
      map.setZoomAndCenter(17.2, spot.lnglat, false, 600);
      map.setPitch(65, false, 600);
      startOrbit(spot.lnglat);
    });

    document.getElementById("btn-walk-from-bell").addEventListener("click", () => {
      planRouteFromBellTower(spot, "walking");
    });

    document.getElementById("btn-drive-from-bell").addEventListener("click", () => {
      planRouteFromBellTower(spot, "driving");
    });

    document.getElementById("btn-nearby-temples").addEventListener("click", () => {
      showNearestTemples(spot);
    });
  }

  function calcDistanceMeters(a, b) {
    if (typeof AMap !== "undefined" && AMap.GeometryUtil) {
      return AMap.GeometryUtil.distance(a, b);
    }
    const rad = Math.PI / 180;
    const dLat = (b[1] - a[1]) * rad;
    const dLng = (b[0] - a[0]) * rad;
    const lat1 = a[1] * rad;
    const lat2 = b[1] * rad;
    const h =
      Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return 2 * 6371000 * Math.asin(Math.sqrt(h));
  }

  function showNearestTemples(originSpot) {
    const temples = window.XIAN_SPOTS.filter(
      (s) => s.id !== originSpot.id && getAffiliationMeta(s.affiliation).isReligiousOrShrine
    )
      .map((s) => ({
        spot: s,
        dist: calcDistanceMeters(originSpot.lnglat, s.lnglat)
      }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 4);

    els.navTitle.textContent = `距离「${originSpot.name}」最近的宗教古迹/祠庙`;
    els.navBody.innerHTML = temples
      .map(
        ({ spot, dist }) => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.06);">
          <span><strong>${spot.name}</strong>（${getAffiliationMeta(spot.affiliation).label}）</span>
          <button class="text-link" style="color:var(--gold);" data-jump="${spot.id}">
            ${(dist / 1000).toFixed(2)} km · 飞往 →
          </button>
        </div>
      `
      )
      .join("");

    els.navBody.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => selectSpot(btn.dataset.jump, true));
    });
    els.navCard.classList.remove("hidden");
  }

  function clearNavigation() {
    if (navController) {
      navController.clear();
      navController = null;
    }
    els.navCard.classList.add("hidden");
  }

  function planRouteFromBellTower(targetSpot, mode) {
    if (typeof AMap === "undefined" || !map) {
      showToast("路径规划需配置高德地图 Key；你仍可直接体验 3D 古刹漫游");
      return;
    }
    clearNavigation();
    navMode = mode;
    const bellCenter = [108.94704, 34.25943];

    if (targetSpot.id === "bell-tower") {
      showToast("当前选中的就是西安钟楼起点");
      return;
    }

    const Service = mode === "walking" ? AMap.Walking : AMap.Driving;
    navController = new Service({
      map,
      hideMarkers: false,
      autoFitView: true
    });

    navController.search(bellCenter, targetSpot.lnglat, (status, result) => {
      if (status === "complete" && result.routes && result.routes.length) {
        const route = result.routes[0];
        const distKm = (route.distance / 1000).toFixed(2);
        const mins = Math.max(1, Math.round(route.time / 60));
        els.navTitle.textContent = `${mode === "walking" ? "步行" : "驾车"}规划：钟楼 → ${targetSpot.name}`;
        els.navBody.innerHTML = `预计距离 <strong>${distKm} 公里</strong> · 约需 <strong>${mins} 分钟</strong>`;
        els.navCard.classList.remove("hidden");
      } else {
        showToast("高德路径规划暂不可用或未返回路线，请稍后重试");
      }
    });
  }

  function getActiveRoute() {
    return window.XIAN_ROUTES.find((r) => r.id === activeRouteId) || null;
  }

  function renderRoutePills() {
    els.routePills.innerHTML = window.XIAN_ROUTES.map(
      (r) => `<button class="route-pill ${r.id === activeRouteId ? "active" : ""}" data-route="${r.id}">${r.name}</button>`
    ).join("");

    els.routePills.querySelectorAll(".route-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rid = btn.dataset.route;
        if (activeRouteId === rid) {
          clearCuratedRoute();
        } else {
          activateCuratedRoute(rid);
        }
      });
    });
  }

  function activateCuratedRoute(routeId) {
    clearCuratedRoute(false);
    const route = window.XIAN_ROUTES.find((r) => r.id === routeId);
    if (!route) return;

    activeRouteId = routeId;
    els.btnClearRoute.classList.remove("hidden");
    renderRoutePills();

    const spots = route.spotIds
      .map((id) => window.XIAN_SPOTS.find((s) => s.id === id))
      .filter(Boolean);

    const path = spots.map((s) => s.lnglat);
    routePolyline = new AMap.Polyline({
      path,
      strokeColor: route.color,
      strokeWeight: 5,
      strokeOpacity: 0.92,
      strokeStyle: "dashed",
      showDir: true,
      zIndex: 45
    });
    map.add(routePolyline);
    syncMarkerVisibility();

    map.setFitView([routePolyline], false, getViewportAvoidPadding());
    setTimeout(() => map.setPitch(52, false, 600), 350);

    els.navTitle.textContent = route.name;
    els.navBody.innerHTML = `
      <div style="margin-bottom:6px;color:#d6cfc1;">${route.desc}</div>
      <div style="display:flex;flex-wrap:wrap;gap:4px;">
        ${spots
          .map(
            (s, i) =>
              `<button class="route-pill" style="padding:3px 8px;font-size:11px;" data-rspot="${s.id}">${i + 1}. ${s.name}</button>`
          )
          .join("")}
      </div>
    `;
    els.navBody.querySelectorAll("[data-rspot]").forEach((b) => {
      b.addEventListener("click", () => selectSpot(b.dataset.rspot, true));
    });
    els.navCard.classList.remove("hidden");
  }

  function clearCuratedRoute(resetView = true) {
    activeRouteId = null;
    if (routePolyline) {
      map.remove(routePolyline);
      routePolyline = null;
    }
    els.btnClearRoute.classList.add("hidden");
    renderRoutePills();
    syncMarkerVisibility();
    if (resetView) {
      els.navCard.classList.add("hidden");
    }
  }

  function clearSearchMarkers() {
    searchResultMarkers.forEach((m) => map.remove(m));
    searchResultMarkers = [];
  }

  function searchAmapPOI() {
    const keyword = els.searchInput.value.trim();
    if (!keyword) {
      clearSearchMarkers();
      renderSpotsList();
      return;
    }

    clearSearchMarkers();
    const placeSearch = new AMap.PlaceSearch({
      city: "西安市",
      citylimit: true,
      pageSize: 8
    });

    placeSearch.search(keyword, (status, result) => {
      if (status !== "complete" || !result.poiList || !result.poiList.pois.length) {
        showToast(`高德未检索到“${keyword}”相关地点`);
        return;
      }

      const pois = result.poiList.pois;
      pois.forEach((poi) => {
        const pos = [poi.location.lng, poi.location.lat];
        const marker = new AMap.Marker({
          position: pos,
          content: `
            <div class="map-pin aff-buddhist">
              <div class="map-pin-label">🔍 ${poi.name}</div>
              <div class="map-pin-stem"></div>
              <div class="map-pin-base"></div>
            </div>
          `,
          offset: new AMap.Pixel(0, 0),
          zIndex: 150
        });
        marker.on("click", () => {
          map.setZoomAndCenter(16.5, pos, false, 600);
          showToast(`${poi.name} · ${poi.address || "西安市"}`, 4000);
        });
        searchResultMarkers.push(marker);
        map.add(marker);
      });

      const first = pois[0];
      map.setZoomAndCenter(15.5, [first.location.lng, first.location.lat], false, 600);
      showToast(`已从高德地图检索到 ${pois.length} 个“${keyword}”相关位置`);
    });
  }

  function startOrbit(centerLngLat) {
    stopOrbit();
    if (centerLngLat) {
      map.setCenter(centerLngLat);
    }
    els.btnOrbit.classList.add("active");
    els.btnOrbit.textContent = "暂停巡游";

    let currentRot = map.getRotation() || 0;
    orbitTimer = setInterval(() => {
      currentRot = (currentRot + 0.45) % 360;
      map.setRotation(currentRot, true);
    }, 45);
  }

  function stopOrbit() {
    if (orbitTimer) {
      clearInterval(orbitTimer);
      orbitTimer = null;
    }
    els.btnOrbit.classList.remove("active");
    els.btnOrbit.textContent = "3D巡游";
  }

  function openVrModal(spot) {
    if (!spot || !spot.vrUrl) return;
    stopOrbit();
    els.vrModalTitle.textContent = spot.vrLabel || `${spot.name} · 3D 数字漫游`;
    els.vrOpenTab.href = spot.vrUrl;
    els.vrIframe.src = spot.vrUrl;
    els.vrModal.classList.remove("hidden");
  }

  function closeVrModal() {
    if (els.vrModal.classList.contains("hidden")) return;
    els.vrModal.classList.add("hidden");
    els.vrIframe.src = "about:blank";
  }

  function bindEvents() {
    // 地图风格切换
    document.querySelectorAll(".style-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".style-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const style = btn.dataset.style;
        if (style === "satellite") {
          satelliteLayer.show();
        } else {
          satelliteLayer.hide();
          map.setMapStyle(style);
        }
      });
    });

    // 城墙界线开关
    let wallVisible = true;
    els.btnToggleWall.addEventListener("click", () => {
      wallVisible = !wallVisible;
      els.btnToggleWall.classList.toggle("active", wallVisible);
      if (wallVisible) {
        cityWallPolygon.show();
        cityWallGlow.show();
      } else {
        cityWallPolygon.hide();
        cityWallGlow.hide();
      }
    });

    // 3D建筑开关
    let buildingsVisible = true;
    els.btnToggleBuildings.addEventListener("click", () => {
      buildingsVisible = !buildingsVisible;
      els.btnToggleBuildings.classList.toggle("active", buildingsVisible);
      if (buildingsVisible) {
        buildingsLayer.show();
      } else {
        buildingsLayer.hide();
      }
    });

    // 3D巡游开关
    els.btnOrbit.addEventListener("click", () => {
      if (orbitTimer) {
        stopOrbit();
      } else {
        startOrbit();
      }
    });

    // 重置视角
    els.btnResetView.addEventListener("click", () => {
      stopOrbit();
      map.setZoomAndCenter(DEFAULT_VIEW.zoom, DEFAULT_VIEW.center, false, 700);
      map.setPitch(DEFAULT_VIEW.pitch, false, 700);
      map.setRotation(DEFAULT_VIEW.rotation, false, 700);
    });

    // 搜索框实时过滤 + 回车/按钮触发高德 POI 搜索
    els.searchInput.addEventListener("input", () => {
      renderAffiliationTabs();
      renderSpotsList();
      if (!els.searchInput.value.trim()) {
        clearSearchMarkers();
      }
    });
    els.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") searchAmapPOI();
    });
    els.btnSearch.addEventListener("click", searchAmapPOI);
    els.btnClearSearch.addEventListener("click", () => {
      els.searchInput.value = "";
      clearSearchMarkers();
      renderAffiliationTabs();
      renderSpotsList();
    });

    els.btnClearRoute.addEventListener("click", () => clearCuratedRoute(true));
    els.btnCloseDetail.addEventListener("click", () => {
      els.detailPanel.classList.add("hidden");
      document.body.classList.remove("detail-open");
      activeSpotId = null;
      renderSpotsList();
    });
    els.btnCloseNav.addEventListener("click", clearNavigation);

    // 侧边栏折叠
    els.toggleSidebar.addEventListener("click", () => {
      const collapsed = els.sidebar.classList.toggle("collapsed");
      document.body.classList.toggle("sidebar-collapsed", collapsed);
      els.toggleSidebar.classList.toggle("collapsed", collapsed);
      els.toggleSidebar.textContent = collapsed ? "▶" : "◀";
    });

    // 动态生成顶栏「3D古刹漫游」下拉列表，并支持 iframe 内切换相邻古迹
    function renderVrMenu() {
      const vrSpots = (window.XIAN_SPOTS || []).filter((s) => s.vrUrl);
      if (els.vrMenuCount) {
        els.vrMenuCount.textContent = String(vrSpots.length);
      }
      if (!els.vrMenuList) return;
      els.vrMenuList.innerHTML = vrSpots
        .map((spot) => {
          const aff = getAffiliationMeta(spot.affiliation);
          return `
          <button type="button" class="vr-menu-item" role="menuitem" data-vr-spot="${spot.id}">
            <span class="vr-menu-item-title">
              <span>${spot.vrLabel || spot.name}</span>
              <span class="badge badge-${spot.affiliation}">${aff.shortLabel}</span>
            </span>
            <span class="vr-menu-item-sub">${spot.sect}</span>
          </button>`;
        })
        .join("");

      els.vrMenuList.querySelectorAll("[data-vr-spot]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const spot = window.XIAN_SPOTS.find((s) => s.id === btn.dataset.vrSpot);
          els.vrMenuList.classList.add("hidden");
          els.btnVrMenu?.setAttribute("aria-expanded", "false");
          if (spot) {
            selectSpot(spot.id, true);
            openVrModal(spot);
          }
        });
      });
    }

    renderVrMenu();

    if (els.btnVrMenu && els.vrMenuList) {
      els.btnVrMenu.addEventListener("click", (e) => {
        e.stopPropagation();
        const isHidden = els.vrMenuList.classList.toggle("hidden");
        els.btnVrMenu.setAttribute("aria-expanded", String(!isHidden));
      });
      document.addEventListener("click", (e) => {
        if (els.vrDropdown && !els.vrDropdown.contains(e.target)) {
          els.vrMenuList.classList.add("hidden");
          els.btnVrMenu.setAttribute("aria-expanded", "false");
        }
      });
    }

    els.btnCloseVr.addEventListener("click", closeVrModal);
    window.addEventListener("message", (event) => {
      if (event.origin !== window.location.origin) return;
      if (els.vrIframe && event.source !== els.vrIframe.contentWindow) return;
      if (!event.data) return;
      if (event.data.type === "CLOSE_VR_MODAL") {
        closeVrModal();
      } else if (event.data.type === "SWITCH_SPOT_VR" && event.data.spotId) {
        const nextSpot = window.XIAN_SPOTS.find((s) => s.id === event.data.spotId && s.vrUrl);
        if (nextSpot) {
          selectSpot(nextSpot.id, true);
          openVrModal(nextSpot);
        }
      }
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (els.vrMenuList && !els.vrMenuList.classList.contains("hidden")) {
          els.vrMenuList.classList.add("hidden");
          els.btnVrMenu?.setAttribute("aria-expanded", "false");
        }
        if (!els.vrModal.classList.contains("hidden")) {
          closeVrModal();
        }
      }
    });
  }

  bindEvents();
  initMap();
})();
