(function () {
  const menu = window.NINGHAI_MENU || [];
  const insights = window.NINGHAI_INSIGHTS || { groups: [], comments: [], sourceNotes: [] };
  const state = { category: "全部", query: "", sort: "recommend" };

  const els = {
    headerStats: document.getElementById("headerStats"),
    recommendGrid: document.getElementById("recommendGrid"),
    search: document.getElementById("searchInput"),
    sort: document.getElementById("sortSelect"),
    tabs: document.getElementById("tabs"),
    grid: document.getElementById("menuGrid"),
    top: document.getElementById("topButton"),
  };

  function priceText(item) {
    return item.priceText || `¥${item.price}`;
  }

  function score(item) {
    let value = item.likes || 0;
    if ((item.tags || []).includes("招牌")) value += 500;
    if ((item.tags || []).includes("高人气")) value += 300;
    if ((item.tags || []).includes("需问价")) value -= 80;
    if (item.imageAccuracy === "exact") value += 90;
    return value;
  }

  function categories() {
    return ["全部", ...Array.from(new Set(menu.map((item) => item.category)))];
  }

  function dishById(id) {
    return menu.find((item) => item.id === id);
  }

  function renderStats() {
    const exact = menu.filter((item) => item.imageAccuracy === "exact").length;
    const withExtra = menu.filter((item) => Array.isArray(item.photos) && item.photos.length).length;
    const categoriesCount = categories().length - 1;
    els.headerStats.innerHTML = [
      ["菜品", menu.length],
      ["分类", categoriesCount],
      ["精确主图", exact],
      ["补充实拍", withExtra],
    ]
      .map(([label, value]) => `<div><strong>${value}</strong><span>${label}</span></div>`)
      .join("");
  }

  function renderRecommendations() {
    const cards = [];
    for (const group of insights.groups || []) {
      const dishes = (group.dishIds || []).map(dishById).filter(Boolean).slice(0, 4);
      cards.push(`
        <article class="recommend-card">
          <div>
            <h3>${group.title}</h3>
            <p>${group.subtitle || ""}</p>
          </div>
          <div class="mini-dishes">
            ${dishes.map((dish) => `<span>${dish.name}</span>`).join("")}
          </div>
          <p class="reason">${group.reason || ""}</p>
        </article>
      `);
    }
    for (const comment of insights.comments || []) {
      cards.push(`
        <article class="recommend-card muted">
          <div>
            <h3>${comment.title}</h3>
            <p>${comment.text}</p>
          </div>
          <span class="source-pill">${comment.source || "资料整理"}</span>
        </article>
      `);
    }
    els.recommendGrid.innerHTML = cards.join("");
  }

  function renderTabs() {
    els.tabs.innerHTML = categories()
      .map((category) => `<button type="button" class="${state.category === category ? "active" : ""}" data-category="${category}">${category}</button>`)
      .join("");
    els.tabs.querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        state.category = button.dataset.category;
        renderTabs();
        renderMenu();
      });
    });
  }

  function filtered() {
    const query = state.query.trim().toLowerCase();
    const result = menu.filter((item) => {
      if (state.category !== "全部" && item.category !== state.category) return false;
      if (!query) return true;
      return [item.name, item.category, item.description, item.source, ...(item.tags || [])].join(" ").toLowerCase().includes(query);
    });
    result.sort((a, b) => {
      if (state.sort === "likes") return (b.likes || 0) - (a.likes || 0);
      if (state.sort === "priceAsc") return (a.price || 0) - (b.price || 0);
      if (state.sort === "priceDesc") return (b.price || 0) - (a.price || 0);
      return score(b) - score(a);
    });
    return result;
  }

  function renderMenu() {
    const items = filtered();
    els.grid.innerHTML = items.map((item) => {
      const photos = Array.isArray(item.photos) ? item.photos : [];
      return `
        <article class="dish-card">
          <div class="dish-image">
            ${item.image ? `<img src="${item.image}" alt="${item.name}" loading="lazy" referrerpolicy="no-referrer" />` : `<div class="placeholder">${item.category}<br>待补精准图</div>`}
            <span class="image-badge ${item.imageAccuracy === "exact" ? "exact" : "missing"}">${item.imageNote || (item.imageAccuracy === "exact" ? "精确图" : "待补图")}</span>
          </div>
          <div class="dish-info">
            <div class="dish-head">
              <h3>${item.name}</h3>
              <strong>${priceText(item)}</strong>
            </div>
            <div class="meta">
              <span>${item.category}</span>
              <span>${item.likes || 0} 人推荐</span>
              ${(item.tags || []).slice(0, 3).map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            ${photos.length ? `<div class="photo-strip">${photos.map((photo, index) => `<a href="${photo.href || photo.src}" target="_blank" rel="noreferrer"><img src="${photo.src}" alt="${item.name}实拍 ${index + 1}" loading="lazy" referrerpolicy="no-referrer" /></a>`).join("")}</div>` : ""}
            <p class="desc">${item.description || ""}</p>
            <p class="source">${item.source || "菜名和价格来自菜单截图；下单前请复核供应。"}</p>
          </div>
        </article>
      `;
    }).join("");
    if (!items.length) els.grid.innerHTML = '<div class="empty">没有找到匹配菜品。</div>';
  }

  els.search.addEventListener("input", () => {
    state.query = els.search.value;
    renderMenu();
  });
  els.sort.addEventListener("change", () => {
    state.sort = els.sort.value;
    renderMenu();
  });
  els.top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  renderStats();
  renderRecommendations();
  renderTabs();
  renderMenu();
})();