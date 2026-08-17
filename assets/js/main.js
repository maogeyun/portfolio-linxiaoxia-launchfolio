(() => {
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (!document.querySelector(".page-fade")) {
    const fade = document.createElement("div");
    fade.className = "page-fade";
    fade.setAttribute("aria-hidden", "true");
    fade.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>";
    document.body.appendChild(fade);
  }

  const nav = document.querySelector("[data-pill-nav]");
  const toggle = document.querySelector("[data-nav-toggle]");
  if (nav) {
    const links = nav.querySelector(".pill-nav__links");
    const contact = nav.querySelector(".pill-nav__contact");
    if (links && contact && !nav.querySelector(".pill-nav__cluster")) {
      const cluster = document.createElement("div");
      cluster.className = "pill-nav__cluster";
      const menu = document.createElement("div");
      menu.className = "pill-nav__menu";
      const dots = document.createElement("div");
      dots.className = "pill-nav__dots";
      dots.setAttribute("aria-hidden", "true");
      dots.innerHTML = "<i></i><i></i><i></i>";
      links.after(cluster);
      links.append(contact);
      menu.append(links);
      cluster.append(menu, dots);
    }
  }
  const setNavOpen = (open) => {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  if (toggle) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      setNavOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("click", (e) => {
      if (nav && !nav.contains(e.target)) setNavOpen(false);
    });
  }

  let lenis = null;
  if (!reduce && typeof Lenis === "function") {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
  }

  const overlay = document.querySelector("[data-overlay]");
  const openOverlay = () => {
    if (!overlay) return;
    overlay.classList.add("is-open");
    document.body.classList.add("overlay-open");
    const first = overlay.querySelector(".overlay__contacts a, .overlay__copy");
    if (first) first.focus();
    if (lenis) lenis.stop();
  };
  const closeOverlay = () => {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    document.body.classList.remove("overlay-open");
    if (lenis) lenis.start();
  };
  document.querySelectorAll("[data-open-contact]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setNavOpen(false);
      openOverlay();
    });
  });
  overlay?.querySelector("[data-close-overlay]")?.addEventListener("click", closeOverlay);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) closeOverlay();
  });

  const ensureWechatPop = () => {
    let pop = document.querySelector("[data-wechat-pop]");
    if (pop) return pop;
    const script = document.querySelector('script[src*="main.js"]');
    const qrSrc = script
      ? new URL("../img/contact/wechat-qr.png", script.src).href
      : "./assets/img/contact/wechat-qr.png";
    pop = document.createElement("div");
    pop.className = "wechat-pop";
    pop.setAttribute("data-wechat-pop", "");
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-modal", "true");
    pop.setAttribute("aria-labelledby", "wechat-pop-title");
    pop.innerHTML = `<div class="wechat-pop__panel">
        <button class="overlay__close" type="button" data-close-wechat aria-label="关闭">×</button>
        <img src="${qrSrc}" width="220" height="220" alt="微信二维码" />
        <h2 id="wechat-pop-title">加微信</h2>
        <p>linxiaoxia_ux</p>
        <button type="button" class="overlay__copy" data-copy="linxiaoxia_ux">复制微信号<em>复制</em></button>
      </div>`;
    document.body.appendChild(pop);
    pop.querySelector("[data-close-wechat]")?.addEventListener("click", closeWechatPop);
    pop.addEventListener("click", (e) => {
      if (e.target === pop) closeWechatPop();
    });
    return pop;
  };
  const openWechatPop = () => {
    const pop = ensureWechatPop();
    pop.classList.add("is-open");
    document.body.classList.add("overlay-open");
    if (lenis) lenis.stop();
  };
  const closeWechatPop = () => {
    const pop = document.querySelector("[data-wechat-pop]");
    if (!pop) return;
    pop.classList.remove("is-open");
    if (!overlay?.classList.contains("is-open")) {
      document.body.classList.remove("overlay-open");
      if (lenis) lenis.start();
    }
  };
  document.querySelectorAll("[data-open-wechat]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      setNavOpen(false);
      closeOverlay();
      openWechatPop();
    });
  });

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const hint = btn.querySelector("em");
    const idle = hint?.dataset.idle || hint?.textContent || "复制";
    if (hint && !hint.dataset.idle) hint.dataset.idle = idle;
    const text = btn.getAttribute("data-copy") || "";
    try {
      await navigator.clipboard.writeText(text);
      btn.classList.add("is-copied");
      if (hint) hint.textContent = "已复制";
      window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (hint) hint.textContent = hint.dataset.idle || idle;
      }, 1600);
    } catch {
      /* ignore */
    }
  });

  const history = document.querySelector("[data-history-stack]");
  const historyMore = document.querySelector("[data-history-more]");
  const historyLabel = document.querySelector("[data-history-more-label]");
  const setHistoryOpen = (open) => {
    if (!history) return;
    history.classList.toggle("is-open", open);
    historyMore?.setAttribute("aria-expanded", open ? "true" : "false");
    if (historyLabel) historyLabel.textContent = open ? "收起" : "查看全部";
    history.querySelectorAll(".history-card").forEach((el) => el.classList.remove("is-active"));
    if (open) history.querySelector(".history-card")?.classList.add("is-active");
  };
  historyMore?.addEventListener("click", (e) => {
    e.stopPropagation();
    setHistoryOpen(!history.classList.contains("is-open"));
  });
  history?.addEventListener("click", (e) => {
    const card = e.target.closest(".history-card");
    if (!history.classList.contains("is-open")) {
      setHistoryOpen(true);
      return;
    }
    if (!card) return;
    const on = card.classList.contains("is-active");
    history.querySelectorAll(".history-card").forEach((el) => el.classList.remove("is-active"));
    if (!on) card.classList.add("is-active");
  });

  const shots = document.querySelectorAll(".case-shot img");
  let zoomLayer = null;
  const closeZoom = () => {
    if (!zoomLayer) return;
    zoomLayer.classList.remove("is-open");
    if (lenis) lenis.start();
  };
  if (shots.length) {
    zoomLayer = document.createElement("div");
    zoomLayer.className = "zoom-layer";
    zoomLayer.setAttribute("role", "dialog");
    zoomLayer.setAttribute("aria-label", "查看图片");
    zoomLayer.innerHTML = "<img alt=\"\" />";
    document.body.appendChild(zoomLayer);
    const zoomImg = zoomLayer.querySelector("img");
    shots.forEach((img) => {
      img.parentElement?.addEventListener("click", () => {
        zoomImg.src = img.currentSrc || img.src;
        zoomImg.alt = img.alt || "";
        zoomLayer.classList.add("is-open");
        if (lenis) lenis.stop();
      });
    });
    zoomLayer.addEventListener("click", closeZoom);
  }

  document.querySelectorAll("[data-accordion]").forEach((root) => {
    root.querySelectorAll(".acc-item").forEach((item, i) => {
      const panel = item.querySelector(".acc-item__panel");
      if (panel && !panel.querySelector(".acc-item__inner")) {
        const inner = document.createElement("div");
        inner.className = "acc-item__inner";
        while (panel.firstChild) inner.appendChild(panel.firstChild);
        panel.appendChild(inner);
      }
      const btn = item.querySelector("button");
      if (!btn) return;
      if (i === 0) item.classList.add("is-open");
      btn.addEventListener("click", () => {
        const open = item.classList.contains("is-open");
        root.querySelectorAll(".acc-item").forEach((el) => el.classList.remove("is-open"));
        if (!open) item.classList.add("is-open");
      });
    });
  });

  document.querySelectorAll(".reveal").forEach((el, i) => {
    if (!el.style.getPropertyValue("--i")) {
      el.style.setProperty("--i", String(i % 8));
    }
  });

  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
  }

  const scrollToHash = (hash) => {
    if (!hash || hash === "#") return false;
    const id = hash.startsWith("#") ? hash.slice(1) : hash;
    const target = document.getElementById(id);
    if (!target) return false;
    const offset = -88;
    if (lenis) lenis.scrollTo(target, { offset });
    else target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    return true;
  };

  const samePageHref = (href) => {
    try {
      const url = new URL(href, location.href);
      return url.pathname.replace(/index\.html$/, "") === location.pathname.replace(/index\.html$/, "");
    } catch (_) {
      return false;
    }
  };

  document.querySelectorAll('a[href*="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const href = a.getAttribute("href");
      if (!href) return;
      const url = new URL(href, location.href);
      if (!samePageHref(href) || !url.hash) return;
      e.preventDefault();
      setNavOpen(false);
      scrollToHash(url.hash);
      if (history.replaceState) history.replaceState(null, "", url.hash);
    });
  });

  if (location.hash) {
    requestAnimationFrame(() => scrollToHash(location.hash));
  }

  const spyMap = [
    ["services", "能力"],
    ["notes", "札记"],
  ];
  const navLinks = [...(nav?.querySelectorAll(".pill-nav__link") || [])];
  const setActiveLabel = (label) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.textContent.trim() === label);
    });
  };
  if (navLinks.length && document.getElementById("services")) {
    const spy = () => {
      const y = window.scrollY + 140;
      let current = "";
      spyMap.forEach(([id, label]) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = label;
      });
      if (current) setActiveLabel(current);
      else {
        navLinks.forEach((link) => {
          if (link.getAttribute("href")?.includes("work")) return;
          link.classList.remove("is-active");
        });
      }
    };
    (lenis ? lenis.on("scroll", spy) : window.addEventListener("scroll", spy, { passive: true }));
    spy();
  }

  const compactMq = window.matchMedia("(max-width: 820px)");
  const setNavCompact = () => {
    if (!nav) return;
    nav.classList.toggle("is-compact", !compactMq.matches && window.scrollY > 12);
  };
  if (lenis) lenis.on("scroll", setNavCompact);
  else window.addEventListener("scroll", setNavCompact, { passive: true });
  compactMq.addEventListener("change", setNavCompact);
  setNavCompact();

  const fan = document.querySelector("[data-fan]");
  const morphFan = document.querySelector("[data-fan-morph]");
  const morphMq = window.matchMedia("(max-width: 900px)");
  if (fan && !reduce && finePointer) {
    fan.addEventListener("pointermove", (e) => {
      if (fan.classList.contains("is-flying")) return;
      const r = fan.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      fan.style.setProperty("--mx", String(Math.max(-1, Math.min(1, x)).toFixed(3)));
      fan.style.setProperty("--my", String(Math.max(-1, Math.min(1, y)).toFixed(3)));
    });
    fan.addEventListener("pointerleave", () => {
      fan.style.setProperty("--mx", "0");
      fan.style.setProperty("--my", "0");
    });
  }

  if (morphFan && reduce) {
    document.querySelector("[data-fan-grid]")?.classList.add("is-landed");
  }

  if (morphFan && !reduce) {
    if (!morphMq.matches) {
      document.documentElement.classList.add("has-fan-morph");
    }
    const cards = [...morphFan.querySelectorAll(".hero-fan__card")];
    const grid = document.querySelector("[data-fan-grid]");
    const medias = grid
      ? [...grid.querySelectorAll(".project-card:not(.project-card--cta) .project-card__media")]
      : [];
    const work = document.getElementById("work");
    const restRot = [-8, 7, 14];
    let rest = null;
    let landedLock = false;
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const snapshotRest = () => {
      rest = cards.map((card) => ({
        x: card.offsetLeft,
        y: card.offsetTop,
        w: card.offsetWidth,
        h: card.offsetHeight,
      }));
    };

    const resetCards = () => {
      landedLock = false;
      morphFan.classList.remove("is-flying", "is-landed");
      grid?.classList.remove("is-landed");
      grid?.classList.add("is-awaiting");
      cards.forEach((card) => {
        card.classList.remove("is-flying");
        card.style.cssText = "";
      });
    };

    const tickMorph = () => {
      if (morphMq.matches || medias.length < 3 || !work) {
        document.documentElement.classList.remove("has-fan-morph");
        morphFan.classList.remove("is-flying", "is-landed");
        grid?.classList.remove("is-awaiting");
        grid?.classList.add("is-landed");
        cards.forEach((card) => {
          card.classList.remove("is-flying");
          card.style.cssText = "";
        });
        return;
      }
      document.documentElement.classList.add("has-fan-morph");
      const vh = window.innerHeight;
      const end = Math.max(120, work.offsetTop - vh * 0.38);
      let p = window.scrollY / end;
      p = Math.max(0, Math.min(1, p));

      if (p <= 0.002) {
        if (morphFan.classList.contains("is-flying") || grid?.classList.contains("is-landed")) {
          resetCards();
        }
        snapshotRest();
        return;
      }

      if (!rest) snapshotRest();

      morphFan.style.setProperty("--mx", "0");
      morphFan.style.setProperty("--my", "0");
      morphFan.classList.add("is-flying");

      const landed = landedLock ? p >= 0.88 : p >= 0.97;
      landedLock = landed;
      morphFan.classList.toggle("is-landed", landed);
      grid.classList.toggle("is-awaiting", !landed);
      grid.classList.toggle("is-landed", landed);

      const fanRect = morphFan.getBoundingClientRect();
      cards.forEach((card, i) => {
        const media = medias[i];
        const pose = rest[i];
        if (!media || !pose) return;
        const delay = i * 0.04;
        const t = easeOut(Math.max(0, Math.min(1, (p - delay) / (1 - delay - 0.02))));
        const dest = media.getBoundingClientRect();
        const sx = fanRect.left + pose.x;
        const sy = fanRect.top + pose.y;
        card.classList.add("is-flying");
        card.style.left = `${sx + (dest.left - sx) * t}px`;
        card.style.top = `${sy + (dest.top - sy) * t}px`;
        card.style.width = `${pose.w + (dest.width - pose.w) * t}px`;
        card.style.height = `${pose.h + (dest.height - pose.h) * t}px`;
        card.style.transform = `rotate(${restRot[i] * (1 - t)}deg)`;
        card.style.borderRadius = `${21.6 - 9.6 * t}px`;
        card.style.zIndex = String(14 - i);
      });
    };

    if (lenis) lenis.on("scroll", tickMorph);
    else window.addEventListener("scroll", tickMorph, { passive: true });
    window.addEventListener("resize", () => {
      if (!morphFan.classList.contains("is-flying")) rest = null;
      tickMorph();
    });
    tickMorph();
  }

  const dock = document.querySelector(".dock");
  if (dock) {
    const dockButtons = [...dock.querySelectorAll(".dock__btn")];
    const wechatIcon = dock.querySelector("[data-open-wechat] svg");
    if (wechatIcon) {
      wechatIcon.setAttribute("viewBox", "0 0 24 24");
      wechatIcon.setAttribute("fill", "currentColor");
      wechatIcon.removeAttribute("width");
      wechatIcon.removeAttribute("height");
      wechatIcon.innerHTML =
        '<path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>';
    }
    dockButtons.forEach((btn, index) => {
      if (btn.querySelector(".dock__btn-label")) return;
      const label = document.createElement("span");
      label.className = "dock__btn-label";
      label.textContent = index === 0 ? "微信" : "下载简历";
      btn.appendChild(label);
    });

    const showDock = () => dock.classList.add("is-in");
    if (reduce) {
      showDock();
    } else {
      const hero = document.querySelector(".hero");
      if (hero && "IntersectionObserver" in window) {
        const dio = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) showDock();
            });
          },
          { threshold: 0.15 }
        );
        dio.observe(hero);
        if (hero.getBoundingClientRect().bottom < 96) showDock();
      } else {
        window.setTimeout(showDock, 480);
      }
    }

    if (!reduce && finePointer) {
      dock.addEventListener("pointerenter", () => {
        dock.classList.add("is-open");
      });
      dock.addEventListener("pointerleave", () => {
        dock.classList.remove("is-open");
      });
    }
  }

  const slot = document.querySelector("[data-word-cycle]");
  if (slot && !reduce) {
    const words = ["做清楚", "研究透", "说清楚"];
    let i = 0;
    window.setInterval(() => {
      slot.classList.add("is-out");
      window.setTimeout(() => {
        i = (i + 1) % words.length;
        slot.textContent = words[i];
        slot.classList.remove("is-out");
      }, 280);
    }, 2400);
  }

  if (!reduce && finePointer) {
    const root = document.createElement("div");
    root.className = "cursor is-hidden";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = '<div class="cursor__blob"><span class="cursor__label"></span></div>';
    document.body.appendChild(root);
    document.documentElement.classList.add("has-cursor");
    const labelEl = root.querySelector(".cursor__label");
    const offsetX = 20;
    const offsetY = 20;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let vx = 0;
    let vy = 0;
    let last = performance.now();
    const stiffness = 500;
    const damping = 60;
    const setMode = (mode, text) => {
      root.classList.toggle("is-grow", mode === "grow");
      root.classList.toggle("is-label", mode === "label");
      if (text != null) labelEl.textContent = text;
    };
    const modeFromTarget = (node) => {
      if (!node || node === document.documentElement || node === document.body) {
        return ["default", ""];
      }
      const el = node.nodeType === 1 ? node : node.parentElement;
      if (!el) return ["default", ""];
      if (el.closest("input, textarea, select, [contenteditable='true']")) {
        return ["default", ""];
      }
      if (el.closest(".project-card, .hero-fan__card")) {
        return ["label", "View Project"];
      }
      if (el.closest(".note-card")) {
        return ["label", "View Article"];
      }
      if (el.closest("a, button, .chip, .text-link, .case-shot, summary, [data-open-contact]")) {
        return ["grow", ""];
      }
      return ["default", ""];
    };
    window.addEventListener(
      "pointermove",
      (e) => {
        x = e.clientX;
        y = e.clientY;
        root.classList.remove("is-hidden");
        const [mode, text] = modeFromTarget(e.target);
        setMode(mode, text);
      },
      { passive: true }
    );
    document.addEventListener(
      "pointerover",
      (e) => {
        const [mode, text] = modeFromTarget(e.target);
        setMode(mode, text);
      },
      { passive: true }
    );
    document.documentElement.addEventListener("mouseleave", () => {
      root.classList.add("is-hidden");
    });
    const tick = (now) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const ax = -stiffness * (rx - x) - damping * vx;
      const ay = -stiffness * (ry - y) - damping * vy;
      vx += ax * dt;
      vy += ay * dt;
      rx += vx * dt;
      ry += vy * dt;
      root.style.transform = `translate3d(${rx + offsetX}px, ${ry + offsetY}px, 0) translate(-50%, 0)`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeOverlay();
      closeWechatPop();
      closeZoom();
      setNavOpen(false);
    }
  });
})();
