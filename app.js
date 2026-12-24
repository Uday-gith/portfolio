/**
 * ============================================================
 * UDAY PORTFOLIO INTERACTIVE ENGINE (Final Verified v7 - Resume Button + Auto-Hide Empty Media)
 * ============================================================
 */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  const $ = (id) => document.getElementById(id);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function safeRun(name, fn) {
    try {
      fn();
    } catch (err) {
      console.error("[Portfolio] Error in " + name + ":", err);
    }
  }

  /* 1. Cursor-Following Crimson Sphere */
  function initCursorSphere() {
    const hero = $("top");
    const sphere = $("hero-sphere");
    const specular = $("hero-sphere-specular");
    const glow = $("hero-glow");
    if (!hero || !sphere || !glow || reducedMotion) return;

    const state = {
      targetX: 0,
      targetY: 0,
      curX: 0,
      curY: 0,
      glowX: 0,
      glowY: 0,
      specX: 0,
      specY: 0,
      active: false,
      t: 0
    };

    function updateTarget(clientX, clientY) {
      const rect = hero.getBoundingClientRect();
      const nx = ((clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
      const maxX = Math.min(rect.width * 0.28, 300);
      const maxY = Math.min(rect.height * 0.25, 190);

      state.targetX = clamp(nx, -1.2, 1.2) * maxX;
      state.targetY = clamp(ny, -1.1, 1.2) * maxY;
      state.active = true;
    }

    window.addEventListener("pointermove", (e) => updateTarget(e.clientX, e.clientY), { passive: true });
    document.addEventListener("pointerleave", () => { state.active = false; });

    function tick() {
      state.t += 0.015;
      const idleX = Math.sin(state.t * 0.9) * 24;
      const idleY = Math.cos(state.t * 0.7) * 16;
      const destX = state.active ? state.targetX : idleX;
      const destY = state.active ? state.targetY : idleY;

      state.curX += (destX - state.curX) * 0.085;
      state.curY += (destY - state.curY) * 0.085;
      state.glowX += (destX * 1.18 - state.glowX) * 0.045;
      state.glowY += (destY * 1.18 - state.glowY) * 0.045;
      state.specX += (destX * 0.35 - state.specX) * 0.14;
      state.specY += (destY * 0.35 - state.specY) * 0.14;

      const scale = 1 + Math.sin(state.t * 0.8) * 0.018;
      sphere.style.transform = `translate3d(${state.curX.toFixed(2)}px, ${state.curY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      glow.style.transform = `translate3d(${state.glowX.toFixed(2)}px, ${state.glowY.toFixed(2)}px, 0)`;
      if (specular) {
        specular.style.transform = `translate3d(${state.specX.toFixed(2)}px, ${state.specY.toFixed(2)}px, 0)`;
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* 2. Resizable Hero Headline Frame */
  function initResizableFrame() {
    const handle = $("resize-handle");
    const title = $("title");
    const badge = $("frame-badge");
    if (!handle || !title || !badge) return;

    const syncBadge = () => {
      const px = Math.round(parseFloat(getComputedStyle(title).fontSize));
      badge.textContent = `${px}px`;
      handle.setAttribute("aria-valuenow", String(px));
    };

    syncBadge();
    window.addEventListener("resize", syncBadge);

    handle.addEventListener("pointerdown", (e) => {
      handle.setPointerCapture(e.pointerId);
      const startX = e.clientX;
      const startY = e.clientY;
      const startSize = parseFloat(getComputedStyle(title).fontSize);

      const onMove = (m) => {
        const delta = (m.clientX - startX) * 0.16 + (m.clientY - startY) * 0.1;
        const nextSize = Math.min(92, Math.max(32, startSize + delta));
        title.style.fontSize = `${nextSize.toFixed(1)}px`;
        syncBadge();
      };

      const onEnd = () => {
        handle.removeEventListener("pointermove", onMove);
        handle.removeEventListener("pointerup", onEnd);
        handle.removeEventListener("pointercancel", onEnd);
      };

      handle.addEventListener("pointermove", onMove);
      handle.addEventListener("pointerup", onEnd);
      handle.addEventListener("pointercancel", onEnd);
    });

    handle.addEventListener("dblclick", () => {
      title.style.fontSize = "";
      syncBadge();
    });

    handle.addEventListener("keydown", (e) => {
      const cur = parseFloat(getComputedStyle(title).fontSize);
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        title.style.fontSize = `${Math.min(92, cur + 4)}px`;
        syncBadge();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        title.style.fontSize = `${Math.max(32, cur - 4)}px`;
        syncBadge();
      }
    });
  }

  /* 3. Interactive Pixel-Art Portrait Canvas */
  function initPortraitCanvas() {
    const cv = $("face");
    if (!cv) return;
    const cx = cv.getContext("2d");
    const S = 600;
    const CELL = 12;
    const N = S / CELL;
    const heat = new Float32Array(N * N);
    const noise = Float32Array.from({ length: N * N }, Math.random);

    const makeLayer = () => {
      const c = document.createElement("canvas");
      c.width = c.height = S;
      return c;
    };

    const real = makeLayer();
    const pix = makeLayer();

    const loadImg = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });

    const coverDraw = (canvas, img) => {
      const m = Math.min(img.width, img.height);
      canvas.getContext("2d").drawImage(
        img,
        (img.width - m) / 2,
        (img.height - m) / 2,
        m,
        m,
        0,
        0,
        S,
        S
      );
    };

    function buildAutoPixel(sourceCanvas) {
      const t = document.createElement("canvas");
      t.width = t.height = 72;
      const tx = t.getContext("2d");
      tx.drawImage(sourceCanvas, 0, 0, 72, 72);
      try {
        const d = tx.getImageData(0, 0, 72, 72);
        for (let i = 0; i < d.data.length; i += 4) {
          d.data[i] = Math.round(d.data[i] / 32) * 32;
          d.data[i + 1] = Math.round(d.data[i + 1] / 36) * 36;
          d.data[i + 2] = Math.round(d.data[i + 2] / 36) * 36;
        }
        tx.putImageData(d, 0, 0);
      } catch (_) {}
      const px = pix.getContext("2d");
      px.imageSmoothingEnabled = false;
      px.drawImage(t, 0, 0, S, S);
    }

    function buildFallbackPlaceholder() {
      const rx = real.getContext("2d");
      const grad = rx.createRadialGradient(S * 0.5, S * 0.35, 30, S * 0.5, S * 0.5, S * 0.62);
      grad.addColorStop(0, "#c81d4e");
      grad.addColorStop(0.5, "#600022");
      grad.addColorStop(1, "#0b0a0b");
      rx.fillStyle = grad;
      rx.fillRect(0, 0, S, S);

      rx.fillStyle = "rgba(0, 0, 0, 0.28)";
      for (let y = 10; y < S; y += 16) {
        for (let x = 10; x < S; x += 16) {
          rx.beginPath();
          rx.arc(x, y, 2.2, 0, Math.PI * 2);
          rx.fill();
        }
      }

      rx.fillStyle = "#f5f2f3";
      rx.font = '400 170px "Redaction 35", Georgia, serif';
      rx.textAlign = "center";
      rx.textBaseline = "middle";
      rx.fillText("UD", S / 2, S / 2 - 14);

      rx.fillStyle = "rgba(245, 242, 243, 0.72)";
      rx.font = '500 22px "Inter", sans-serif';
      rx.fillText("Drop your photo at images/me.jpg", S / 2, S / 2 + 125);

      buildAutoPixel(real);
    }

    let running = false;
    function paint() {
      cx.drawImage(pix, 0, 0);
      let live = false;
      for (let i = 0; i < heat.length; i++) {
        if (heat[i] <= 0) continue;
        if (heat[i] > noise[i] * 0.8) {
          const x = (i % N) * CELL;
          const y = ((i / N) | 0) * CELL;
          cx.drawImage(real, x, y, CELL, CELL, x, y, CELL, CELL);
        }
        heat[i] -= 0.016;
        live = true;
      }
      running = live;
      if (live) requestAnimationFrame(paint);
    }

    function disturb(e) {
      const r = cv.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * N;
      const py = ((e.clientY - r.top) / r.height) * N;
      const R = 11;
      for (let y = 0; y < N; y++) {
        for (let x = 0; x < N; x++) {
          const d = Math.hypot(x + 0.5 - px, y + 0.5 - py) / R;
          if (d < 1) {
            heat[y * N + x] = Math.max(heat[y * N + x], Math.min(1.25, (1 - d) * 2.2));
          }
        }
      }
      if (!running) {
        running = true;
        requestAnimationFrame(paint);
      }
    }

    cv.addEventListener("pointermove", disturb);
    cv.addEventListener("pointerdown", disturb);

    Promise.all([loadImg("images/me.jpg"), loadImg("images/me-pixel.jpg")]).then(([a, b]) => {
      if (!a) {
        buildFallbackPlaceholder();
        paint();
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            buildFallbackPlaceholder();
            paint();
          });
        }
        return;
      }
      coverDraw(real, a);
      if (b) coverDraw(pix, b);
      else buildAutoPixel(real);
      paint();
    });
  }

  /* 4. Card Spotlight Hover */
  function attachSpotlights(container) {
    if (!container || reducedMotion) return;
    container.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".work-card, .bento-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  /* 5. Shared UI Builders & Empty-Box Auto-Removal */
  function pruneBoard(board) {
    if (!board || !board.isConnected) return;

    board.querySelectorAll(".tiles").forEach((grid) => {
      if (!grid.querySelector(".tile")) grid.remove();
    });

    board.querySelectorAll(".video-tiles").forEach((grid) => {
      if (!grid.querySelector(".video-tile")) grid.remove();
    });

    const hasContent = Boolean(
      board.querySelector(".tile, .video-tile, .wide-mockup, .single-banner, .modal-links")
    );

    if (!hasContent) {
      if (board.id) {
        const jumpLink = document.querySelector(`.jump-bar a[href="#${board.id}"]`);
        if (jumpLink) jumpLink.hidden = true;
      }
      board.remove();
    }
  }

  function bindMediaCleanup(root) {
    if (!root) return;

    root.querySelectorAll(".tile img, .wide-mockup img, .single-banner img").forEach((img) => {
      const box = img.parentElement;
      if (!box) return;

      const onSuccess = () => {
        box.hidden = false;
        box.classList.add("has-img");
      };

      const onFailure = () => {
        const board = box.closest(".board");
        box.remove();
        if (board) pruneBoard(board);
      };

      img.addEventListener("load", onSuccess, { once: true });
      img.addEventListener("error", onFailure, { once: true });

      if (img.complete) {
        if (img.naturalWidth > 0) onSuccess();
        else onFailure();
      }
    });

    root.querySelectorAll(".video-tile video").forEach((video) => {
      const box = video.parentElement;
      if (!box) return;

      const onReady = () => {
        box.hidden = false;
        box.classList.add("has-video");
      };

      const onFailure = () => {
        const board = box.closest(".board");
        box.remove();
        if (board) pruneBoard(board);
      };

      video.addEventListener("loadedmetadata", onReady, { once: true });
      video.addEventListener("error", onFailure, { once: true });

      if (video.error) onFailure();
      else if (video.readyState >= 1) onReady();
    });
  }

  function rollButtonHtml(label, href, variant = "ghost", external = false) {
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `
      <a class="roll-btn roll-btn--${variant}" href="${href}"${attrs}>
        <span class="roll-btn-track">
          <span class="roll-btn-text roll-btn-text--primary">${label}</span>
          <span class="roll-btn-text roll-btn-text--clone" aria-hidden="true">${label}</span>
        </span>
      </a>
    `;
  }

  function coverHtml(p) {
    const tags = p.type.map((t) => DATA.filterLabels[t] || t).join(" &middot; ");
    return `
      <div class="cover" style="--c:${p.color}">
        <span class="cover-title">${p.name}</span>
        <span class="cover-sub">${tags}</span>
        <img src="images/${p.id}.jpg" alt="${p.name} cover" loading="lazy" onload="this.parentElement.classList.add('has-img')" onerror="this.remove()">
      </div>
    `;
  }

  function tilesHtml(dir, stem, count) {
    const items = Array.from({ length: count }, (_, i) => {
      const idx = i + 1;
      const path = `images/${dir}/${stem}-${idx}.jpg`;
      return `
        <div class="tile" hidden>
          <img src="${path}" alt="${dir} ${stem} ${idx}">
        </div>
      `;
    }).join("");
    return `<div class="tiles">${items}</div>`;
  }

  function videoTileItemHtml(path, label) {
    return `
      <div class="video-tile">
        <span>${label}</span>
        <code>${path}</code>
        <video src="${path}#t=0.1" controls playsinline preload="metadata"></video>
      </div>
    `;
  }

  function videoTilesHtml(dir, stem, count) {
    const items = Array.from({ length: count }, (_, i) => {
      const idx = i + 1;
      const path = `${dir}/${stem}-${idx}.mp4`;
      return videoTileItemHtml(path, `${stem} ${idx}`);
    }).join("");
    return `<div class="video-tiles">${items}</div>`;
  }

  function projectVideosHtml(videoFiles) {
    if (!Array.isArray(videoFiles) || !videoFiles.length) return "";
    const items = videoFiles.map((file, idx) => {
      const path = file.includes("/") ? file : `videos/${file}`;
      return videoTileItemHtml(path, `Reel ${idx + 1}`);
    }).join("");
    return boardHtml("Reels & Video Edits", "9:16 Vertical Video (.mp4)", `<div class="video-tiles">${items}</div>`);
  }

  function singleImageHtml(path, label) {
    return `
      <div class="single-banner" hidden>
        <img src="${path}" alt="${label}">
      </div>
    `;
  }

  function wideMockupHtml(dir) {
    const path = `images/${dir}/mockup.jpg`;
    return `
      <div class="wide-mockup" hidden>
        <img src="${path}" alt="${dir} phone mockup">
      </div>
    `;
  }

  function boardHtml(title, subtitle, bodyHtml, id = "") {
    return `
      <div class="board"${id ? ` id="${id}"` : ""}>
        <div class="board-head">
          <h3>${title}</h3>
          <small>${subtitle}</small>
        </div>
        ${bodyHtml}
      </div>
    `;
  }

  /* 6. Selected Work Grid, Filters & Modal */
  function initSelectedWork() {
    if (!DATA) return;
    const filterEl = $("filters");
    const gridEl = $("grid");
    const modal = $("project-modal");
    if (!filterEl || !gridEl || !modal) return;

    function renderGrid(activeFilter) {
      const items = DATA.projects.filter(
        (p) => activeFilter === "All" || p.type.includes(activeFilter)
      );

      gridEl.innerHTML = items.map((p) => {
        const categoryText = p.type.map((t) => DATA.filterLabels[t] || t).join(" &middot; ");
        const toolTags = (p.tools || []).slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join("");
        return `
          <button type="button" class="work-card" data-id="${p.id}">
            ${coverHtml(p)}
            <div class="work-body">
              <div class="work-meta-row">
                <span class="work-eyebrow">${categoryText}</span>
                <span class="work-arrow" aria-hidden="true">&#8599;</span>
              </div>
              <h3>${p.name}</h3>
              <span class="work-role">${p.role}</span>
              ${toolTags ? `<div class="tag-row">${toolTags}</div>` : ""}
            </div>
          </button>
        `;
      }).join("");

      Array.from(filterEl.children).forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.filter === activeFilter));
      });
    }

    filterEl.innerHTML = Object.entries(DATA.filterLabels).map(([key, label]) => {
      const count = key === "All"
        ? DATA.projects.length
        : DATA.projects.filter((p) => p.type.includes(key)).length;
      return `<button type="button" class="filter-btn" data-filter="${key}" aria-pressed="${key === "All"}">${label} (${count})</button>`;
    }).join("");

    filterEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (btn) renderGrid(btn.dataset.filter);
    });

    gridEl.addEventListener("click", (e) => {
      const card = e.target.closest(".work-card");
      if (!card) return;
      const project = DATA.projects.find((p) => p.id === card.dataset.id);
      if (project) openProjectModal(project);
    });

    function openProjectModal(p) {
      const isUI = p.type.includes("UI");
      const boardTitle = p.boardTitle || (isUI ? "Screens" : "Instagram Feed");
      const boardSub = p.boardSubtitle || (isUI ? "Website UI" : "Static post 1080x1080");
      const linksHtml = Object.entries(p.links || {})
        .map(([label, url], idx) => rollButtonHtml(label, url, idx === 0 ? "crimson" : "ghost", true))
        .join("");

      modal.innerHTML = `
        <div class="modal-scroll">
          <div class="modal-topbar">
            <span class="eyebrow" style="margin:0">${p.type.map((t) => DATA.filterLabels[t] || t).join(" &middot; ")}</span>
            <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close project details">&times;</button>
          </div>
          ${coverHtml(p)}
          <h2 id="modal-title" class="font-pixel modal-title">${p.name}</h2>
          <p class="modal-desc">${p.text}</p>

          <div class="meta-strip">
            <div><span class="meta-label">Client</span><span class="meta-value">${p.client}</span></div>
            <div><span class="meta-label">My Role</span><span class="meta-value">${p.role}</span></div>
            ${p.tools && p.tools.length ? `<div><span class="meta-label">Tools</span><span class="meta-value">${p.tools.join(", ")}</span></div>` : ""}
            ${p.result ? `<div><span class="meta-label">Outcome</span><span class="meta-value">${p.result}</span></div>` : ""}
          </div>

          ${projectVideosHtml(p.videos)}
          ${boardHtml(boardTitle, boardSub, tilesHtml(p.id, "post", p.tileCount || 8) + wideMockupHtml(p.id))}
          ${linksHtml ? `<div class="modal-links">${linksHtml}</div>` : ""}
        </div>
      `;

      bindMediaCleanup(modal);
      modal.showModal();
      $("modal-close-btn").addEventListener("click", () => modal.close());
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });

    modal.addEventListener("close", () => {
      modal.querySelectorAll("video").forEach((v) => v.pause());
    });

    attachSpotlights(gridEl);
    renderGrid("All");
  }

  /* 7. Render Services, Process, About, Contact & Designs */
  function renderStaticSections() {
    if (!DATA) return;

    if ($("hero-status") && DATA.statusText) {
      $("hero-status").textContent = DATA.statusText;
    }

    const servicesEl = $("services-grid");
    if (servicesEl) {
      servicesEl.innerHTML = DATA.services.map((s) => `
        <article class="bento-card">
          <span class="service-num">${s.num}</span>
          <h3>${s.title}</h3>
          <p>${s.description}</p>
          <div class="tag-row" style="margin-top:16px">
            ${s.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
        </article>
      `).join("");
      attachSpotlights(servicesEl);
    }

    const processEl = $("process-list");
    if (processEl) {
      processEl.innerHTML = DATA.process.map((p) => `
        <li class="process-step">
          <span class="step-index">${p.step}</span>
          <h3>${p.title}</h3>
          <p>${p.text}</p>
        </li>
      `).join("");
    }

    const a = DATA.about;
    const aboutEl = $("about-bento");
    if (aboutEl && a) {
      aboutEl.innerHTML = `
        <article class="bento-card about-span-7 about-copy">
          <p class="eyebrow">Story</p>
          ${a.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          ${a.resume ? `<div class="about-actions">${rollButtonHtml("View Resume", encodeURI(a.resume), "crimson", true)}</div>` : ""}
        </article>
        <article class="bento-card about-span-5">
          <p class="eyebrow">Education</p>
          <div class="edu-item">
            <span class="edu-period">${a.education.period}</span>
            <p class="edu-title">${a.education.degree}</p>
            <p class="edu-sub">${a.education.institution}</p>
          </div>
          <p class="eyebrow" style="margin-top:26px">Primary Toolkit</p>
          <div class="tool-chips">
            ${a.tools.map((tool) => `<span class="tool-chip">${tool}</span>`).join("")}
          </div>
        </article>
        <article class="bento-card about-span-12">
          <p class="eyebrow">Roles &amp; Community</p>
          <div class="bento-3" style="margin-top:14px">
            ${a.highlights.map((h) => `
              <div>
                <p style="font-weight:600;color:var(--text-primary)">${h.role}</p>
                <p style="font-size:0.9rem;color:var(--text-secondary)">${h.org}</p>
              </div>
            `).join("")}
          </div>
        </article>
      `;
      attachSpotlights(aboutEl);
    }

    const contactEl = $("contact-links");
    if (contactEl) {
      const entries = Object.entries(DATA.contact).filter(([, v]) => Boolean(v && v.trim()));
      const linkButtons = entries.map(([k, v], i) => {
        const href = k === "Email" ? `mailto:${v}` : k === "WhatsApp" ? `https://wa.me/${v}` : v;
        const label = k === "WhatsApp" ? "Message on WhatsApp" : k === "Email" ? "Email me" : k;
        return rollButtonHtml(label, href, i === 0 ? "crimson" : "ghost", k !== "Email");
      }).join("");

      const emailVal = DATA.contact.Email;
      const copyBtn = emailVal ? `<button type="button" class="copy-btn" id="copy-email-btn">Copy ${emailVal}</button>` : "";
      contactEl.innerHTML = linkButtons + copyBtn;

      const copyBtnEl = $("copy-email-btn");
      if (copyBtnEl && emailVal) {
        copyBtnEl.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(emailVal);
            copyBtnEl.textContent = "Email copied!";
            copyBtnEl.classList.add("copied");
            setTimeout(() => {
              copyBtnEl.textContent = `Copy ${emailVal}`;
              copyBtnEl.classList.remove("copied");
            }, 2200);
          } catch (_) {
            window.location.href = `mailto:${emailVal}`;
          }
        });
      }
    }

    const boardsEl = $("boards");
    if (boardsEl) {
      boardsEl.innerHTML = DATA.designBoards.map((b) => {
        let content =
          b.kind === "video"
            ? videoTilesHtml(b.dir, b.stem, b.count)
            : b.kind === "single"
              ? singleImageHtml(b.image, b.title)
              : tilesHtml(b.dir, b.stem, b.count);
        if (b.showMockup) content += wideMockupHtml(b.dir);
        if (b.extraLinks && b.extraLinks.length) {
          content += `<div class="modal-links" style="margin-top:16px">${b.extraLinks
            .map((l) => rollButtonHtml(l.label, l.url, "ghost", true))
            .join("")}</div>`;
        }
        return boardHtml(b.title, b.subtitle, content, b.id);
      }).join("");
      bindMediaCleanup(boardsEl);
    }

    const yr = String(new Date().getFullYear());
    if ($("year")) $("year").textContent = yr;
    if ($("year-designs")) $("year-designs").textContent = yr;
  }

  /* 8. Image Lightbox */
  function initLightbox() {
    const lb = $("lightbox-modal");
    const lbImg = $("lightbox-img");
    const lbCap = $("lightbox-caption");
    const lbClose = $("lightbox-close");
    if (!lb || !lbImg || !lbCap || !lbClose) return;

    document.addEventListener("click", (e) => {
      const img = e.target.closest(".tile.has-img img, .wide-mockup.has-img img, .single-banner.has-img img");
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = img.alt;
      lb.showModal();
    });

    lbClose.addEventListener("click", () => lb.close());
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.close();
    });
  }

  /* 8b. Pause other videos when one starts playing */
  function initVideoControls() {
    document.addEventListener("play", (e) => {
      if (e.target && e.target.tagName === "VIDEO") {
        document.querySelectorAll("video").forEach((v) => {
          if (v !== e.target && !v.paused) v.pause();
        });
      }
    }, true);
  }

  /* 9. Hash Routing (Home <-> Designs Tab) & Active Nav */
  function initRouting() {
    const designHashes = ["designs", "social", "logos", "motion", "feed", "print"];
    const homeView = $("home-view");
    const designsView = $("designs-view");
    const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
    if (!homeView || !designsView) return;

    function setActiveNav(key) {
      navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === key));
    }

    function navigateToHash(rawHash) {
      const hash = rawHash.replace(/^#/, "");
      const isDesigns = designHashes.includes(hash);
      homeView.hidden = isDesigns;
      designsView.hidden = !isDesigns;

      if (isDesigns) {
        setActiveNav("designs");
        if (hash === "designs") {
          window.scrollTo({ top: 0, behavior: "auto" });
        } else {
          const target = $(hash);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        setActiveNav(hash && hash !== "top" ? hash : "work");
        if (hash && hash !== "top") {
          const target = $(hash);
          if (target) target.scrollIntoView({ behavior: "smooth" });
        } else if (hash === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
    }

    window.addEventListener("hashchange", () => navigateToHash(location.hash));

    document.querySelectorAll(".nav-links a, #nav-brand, #back-to-home").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        const targetHash = anchor.getAttribute("href");
        if (targetHash === location.hash) {
          navigateToHash(targetHash);
        }
      });
    });

    navigateToHash(location.hash);

    if ("IntersectionObserver" in window) {
      const secObserver = new IntersectionObserver((entries) => {
        if (!designsView.hidden) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      }, { rootMargin: "-40% 0px -50% 0px" });

      ["work", "services", "about", "contact"].forEach((id) => {
        const el = $(id);
        if (el) secObserver.observe(el);
      });
    }
  }

  /* Boot each module safely */
  safeRun("renderStaticSections", renderStaticSections);
  safeRun("initSelectedWork", initSelectedWork);
  safeRun("initCursorSphere", initCursorSphere);
  safeRun("initResizableFrame", initResizableFrame);
  safeRun("initPortraitCanvas", initPortraitCanvas);
  safeRun("initLightbox", initLightbox);
  safeRun("initVideoControls", initVideoControls);
  safeRun("initRouting", initRouting);
})();
