"use client";

import { useEffect } from "react";
import { BASE_PATH, withBase } from "@/config/site.config";

interface WedencePageProps {
  html: string;
  extraCss?: string[];
}

export function WedencePage({ html, extraCss = [] }: WedencePageProps) {
  useEffect(() => {
    // 1. FAQ / Accordion toggles
    const onFaqClick = (e: Event) => {
      const btn = e.currentTarget as HTMLButtonElement;
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      const controlsId = btn.getAttribute("aria-controls");
      const panel = controlsId ? document.getElementById(controlsId) : (btn.nextElementSibling as HTMLElement | null);
      if (panel) {
        panel.hidden = expanded;
        panel.style.display = expanded ? "" : "block";
      }
    };
    const faqBtns = Array.from(document.querySelectorAll<HTMLButtonElement>("button[aria-expanded]"));
    faqBtns.forEach((b) => b.addEventListener("click", onFaqClick));

    // 2. Smooth scrolling for anchor links
    const onAnchorClick = (e: Event) => {
      const link = e.currentTarget as HTMLAnchorElement;
      const href = link.getAttribute("href") || "";
      const hashIdx = href.indexOf("#");
      if (hashIdx === -1) return;
      const id = href.slice(hashIdx + 1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", "#" + id);
      }
    };
    const anchorLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]'));
    anchorLinks.forEach((l) => l.addEventListener("click", onAnchorClick));

    // 3. Mobile menu drawer toggle
    const menuBtn = document.querySelector<HTMLButtonElement>('[class*="Landing-module__"][class*="__menuBtn"]');
    const mobileNav = document.querySelector<HTMLElement>('[class*="Landing-module__"][class*="__navMobile"]');
    const onMenuClick = () => {
      if (!mobileNav) return;
      const isOpen = mobileNav.style.display === "flex" || mobileNav.style.display === "block";
      mobileNav.style.display = isOpen ? "none" : "flex";
    };
    if (menuBtn) menuBtn.addEventListener("click", onMenuClick);

    // 4. SplitWords & section reveal animations
    const wordSelector = '[class*="SplitWords-module__"][class*="__word"]';
    const revealWordsIn = (container: ParentNode) => {
      const words = Array.from(container.querySelectorAll<HTMLElement>(wordSelector));
      words.forEach((word, i) => {
        word.style.transition = `opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(i * 35, 420)}ms, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(i * 35, 420)}ms`;
        word.style.opacity = "1";
        word.style.transform = "none";
      });
    };

    // Reveal words and content blocks smoothly without breaking ChaosToOrder or JourneyThread
    revealWordsIn(document);
    document.querySelectorAll<HTMLElement>("main section *, main [data-reveal], [data-reveal]").forEach((el) => {
      if (el.getAttribute("aria-hidden") === "true") return;
      const cls = typeof el.className === "string" ? el.className : "";
      if (
        cls.includes("dotLabel") ||
        cls.includes("ChaosToOrder-module__") ||
        cls.includes("JourneyThread-module__") ||
        cls.includes("lpNightDusk") ||
        cls.includes("lpShoot")
      ) {
        return;
      }
      if (getComputedStyle(el).opacity === "0") {
        el.style.transition = "opacity 0.55s ease, transform 0.55s ease";
        el.style.opacity = "1";
        if (getComputedStyle(el).transform !== "none") {
          el.style.transform = "none";
        }
      }
    });

    // 4b. SignatureWrite handwriting clip-path wipe animation ("handled.", "run it.", "Leave the rest to us.", "shown, not told.")
    const sigEls: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>('[style*="clip-path"]').forEach((el) => {
      const cp = el.style.clipPath || getComputedStyle(el).clipPath;
      if (cp && cp.includes("105%")) {
        sigEls.push(el);
      }
    });
    const checkSigs = () => {
      sigEls.forEach((el) => {
        if (el.dataset.sigDone) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.15 && r.bottom > -40) {
          el.dataset.sigDone = "1";
          el.style.transition = "clip-path 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s";
          el.style.clipPath = "inset(-40% -12% -40% -12%)";
        }
      });
    };
    window.addEventListener("scroll", checkSigs, { passive: true });
    checkSigs();

    // 5. Sticky .sheet sections negative top offset + ResizeObserver
    const sheets = Array.from(document.querySelectorAll<HTMLElement>('[class*="Landing-module__"][class*="__sheet"]'));
    const updateStickySheets = () => {
      sheets.forEach((sheet) => {
        const h = sheet.offsetHeight;
        sheet.style.top = h > window.innerHeight ? `${window.innerHeight - h}px` : "0px";
      });
    };
    updateStickySheets();
    window.addEventListener("resize", updateStickySheets, { passive: true });
    let sheetRo: ResizeObserver | null = null;
    if ("ResizeObserver" in window && sheets.length > 0) {
      sheetRo = new ResizeObserver(updateStickySheets);
      sheets.forEach((s) => sheetRo?.observe(s));
    }

    // Eager-load carousel/offscreen images
    document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
      img.loading = "eager";
    });

    // 6. ScrollRail (--p, --at, spinning petals 900deg, data-dark, click-to-scroll)
    const rail = document.querySelector<HTMLElement>('[class*="ScrollRail-module__"][class*="__rail"]');
    let railRaf = 0;
    if (rail) {
      const fill = rail.querySelector<HTMLElement>('[class*="__fill"]');
      const bead = rail.querySelector<HTMLElement>('[class*="__bead"]');
      const dots = Array.from(rail.querySelectorAll<HTMLElement>('[class*="__dot"]'));
      const pctEl =
        rail.querySelector<HTMLElement>('[class*="__pct"]') ||
        Array.from(rail.querySelectorAll<HTMLElement>("span, div")).find(
          (el) => el.children.length === 0 && /^\d+%$/.test((el.textContent || "").trim())
        );
      const sectionIds = ["top", "demos", "features", "whatsapp", "how", "day", "stories", "concierge", "pricing", "faq", "start"];
      const sectionEls = sectionIds.map((id) => document.getElementById(id));

      if (fill) fill.style.height = "";
      if (bead) bead.style.top = "";

      const getTops = () => {
        const tops: number[] = [];
        sectionEls.forEach((sec, idx) => {
          if (!sec) {
            tops.push(idx === 0 ? 0 : tops[idx - 1] || 0);
            return;
          }
          const prev = sec.style.position;
          sec.style.position = "static";
          const top = Math.max(0, sec.getBoundingClientRect().top + window.scrollY);
          sec.style.position = prev;
          tops.push(top);
        });
        return tops;
      };

      let sectionTops = getTops();
      const layoutDots = () => {
        sectionTops = getTops();
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        dots.forEach((dot, idx) => {
          const at = idx === 0 ? 0 : Math.min(1, Math.max(0, (sectionTops[idx] || 0) / maxScroll));
          dot.style.setProperty("--at", String(at));
        });
      };

      dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
          layoutDots();
          window.scrollTo({ top: sectionTops[idx] || 0, behavior: "smooth" });
        });
      });

      const updateRail = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, scrollTop / maxScroll));
        rail.style.setProperty("--p", String(p));
        if (pctEl) pctEl.textContent = `${Math.round(p * 100)}%`;

        let activeIdx = 0;
        const triggerY = scrollTop + window.innerHeight * 0.35;
        sectionTops.forEach((top, idx) => {
          if (top <= triggerY) activeIdx = idx;
        });

        const activeSec = sectionEls[activeIdx];
        if (activeSec) {
          const cls = activeSec.className || "";
          const isDark =
            cls.includes("sheet--ink") ||
            cls.includes("lpNight") ||
            cls.includes("lpFinal") ||
            activeSec.id === "concierge" ||
            activeSec.id === "start";
          if (isDark) rail.setAttribute("data-dark", "");
          else rail.removeAttribute("data-dark");
        }

        dots.forEach((dot, idx) => {
          if (idx < activeIdx) {
            dot.setAttribute("data-state", "past");
            dot.removeAttribute("aria-current");
          } else if (idx === activeIdx) {
            dot.setAttribute("data-state", "active");
            dot.setAttribute("aria-current", "true");
          } else {
            dot.setAttribute("data-state", "next");
            dot.removeAttribute("aria-current");
          }
        });
      };

      layoutDots();
      window.addEventListener("resize", () => { layoutDots(); updateRail(); }, { passive: true });
      let lastY = -1;
      const tickRail = () => {
        const y = window.scrollY;
        if (y !== lastY) {
          lastY = y;
          updateRail();
        }
        railRaf = requestAnimationFrame(tickRail);
      };
      railRaf = requestAnimationFrame(tickRail);
      updateRail();
    }

    // 7. #how JourneyThread scroll animation
    const journeyBody = document.querySelector<HTMLElement>('[class*="JourneyThread-module__"][class*="__body"]');
    let journeyRaf = 0;
    if (journeyBody) {
      const track = journeyBody.querySelector<HTMLElement>('[class*="__track"]');
      const thread = journeyBody.querySelector<HTMLElement>('[class*="__thread"]');
      const tip = journeyBody.querySelector<HTMLElement>('[class*="__tip"]');
      const stations = Array.from(journeyBody.querySelectorAll<HTMLElement>('[class*="__station"]'));

      const updateJourney = () => {
        const bodyRect = journeyBody.getBoundingClientRect();
        const trackHeight = track ? track.offsetHeight : bodyRect.height;
        const triggerY = window.innerHeight * 0.88;
        const tipY = window.innerHeight * 0.85;
        const progress = Math.min(1, Math.max(0, (tipY - bodyRect.top) / Math.max(1, bodyRect.height)));

        if (thread) {
          thread.style.transformOrigin = "top center";
          thread.style.transform = `scaleY(${progress})`;
        }
        if (tip) {
          tip.style.transform = `translateY(${progress * trackHeight}px)`;
        }

        stations.forEach((st) => {
          const stRect = st.getBoundingClientRect();
          const active = stRect.top <= triggerY;
          st.style.transition = "opacity 0.45s ease, transform 0.45s ease";
          st.style.opacity = active ? "1" : "0.25";
          st.style.transform = active ? "translateX(0)" : "translateX(18px)";

          const beadFill = st.querySelector<HTMLElement>('[class*="__beadFill"]');
          const beadRing = st.querySelector<HTMLElement>('[class*="__beadRing"]');
          if (beadFill) {
            beadFill.style.transition = "opacity 0.35s ease, transform 0.35s ease";
            beadFill.style.opacity = active ? "1" : "0";
            beadFill.style.transform = active ? "scale(1)" : "scale(0)";
          }
          if (beadRing) {
            beadRing.style.transition = "opacity 0.35s ease, transform 0.35s ease";
            beadRing.style.opacity = active ? "1" : "0";
            beadRing.style.transform = active ? "scale(1)" : "scale(0.6)";
          }

          st.querySelectorAll<HTMLElement>('[class*="__you"], [class*="__team"]').forEach((lane) => {
            lane.style.transition = "opacity 0.45s ease 0.08s, transform 0.45s ease 0.08s";
            lane.style.opacity = active ? "1" : "0";
            lane.style.transform = active ? "translateY(0)" : "translateY(10px)";
          });
        });
      };

      let lastTop = Number.NaN;
      const tickJourney = () => {
        const top = journeyBody.getBoundingClientRect().top;
        if (top !== lastTop) {
          lastTop = top;
          updateJourney();
        }
        journeyRaf = requestAnimationFrame(tickJourney);
      };
      journeyRaf = requestAnimationFrame(tickJourney);
      updateJourney();
    }

    // 8. Hero "Tap to open the invite" -> mount live /eur1/ iframe
    document.querySelectorAll<HTMLButtonElement>("button").forEach((btn) => {
      if ((btn.textContent || "").toLowerCase().includes("tap to open the invite")) {
        btn.addEventListener("click", () => {
          const container = btn.parentElement;
          if (container && !container.querySelector("iframe")) {
            const base = BASE_PATH || (window.location.pathname.startsWith("/wedding") ? "/wedding" : "");
            const iframe = document.createElement("iframe");
            iframe.src = `${base}/eur1/`;
            iframe.title = "Live wedding invitation demo";
            iframe.style.cssText =
              "width:100%;height:100%;border:0;position:absolute;inset:0;z-index:20;border-radius:inherit;background:#0d1323;";
            container.appendChild(iframe);
          }
          btn.style.transition = "opacity 0.35s ease, transform 0.35s ease";
          btn.style.opacity = "0";
          btn.style.pointerEvents = "none";
          setTimeout(() => { btn.style.display = "none"; }, 360);
        });
      }
    });

    // 9. DriftRail auto-drift + click-and-drag (#demos & #stories)
    const driftRafs: number[] = [];
    document.querySelectorAll<HTMLElement>('[class*="DriftRail-module__"][class*="__rail"]').forEach((railEl) => {
      let paused = false;
      let isDragging = false;
      let startX = 0;
      let startScroll = 0;

      railEl.addEventListener("mouseenter", () => { paused = true; });
      railEl.addEventListener("mouseleave", () => {
        paused = false;
        isDragging = false;
        railEl.removeAttribute("data-dragging");
      });
      railEl.addEventListener("mousedown", (e) => {
        isDragging = true;
        paused = true;
        startX = e.pageX - railEl.offsetLeft;
        startScroll = railEl.scrollLeft;
        railEl.setAttribute("data-dragging", "true");
      });
      window.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        paused = false;
        railEl.removeAttribute("data-dragging");
      });
      railEl.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - railEl.offsetLeft;
        railEl.scrollLeft = startScroll - (x - startX) * 1.2;
      });

      let dir = 1;
      let accum = 0;
      const drift = () => {
        if (!paused && !isDragging && railEl.scrollWidth > railEl.clientWidth) {
          accum += 0.45 * dir;
          if (Math.abs(accum) >= 1) {
            const step = Math.trunc(accum);
            accum -= step;
            railEl.scrollLeft += step;
            if (railEl.scrollLeft + railEl.clientWidth >= railEl.scrollWidth - 2) dir = -1;
            else if (railEl.scrollLeft <= 1) dir = 1;
          }
        }
        driftRafs.push(requestAnimationFrame(drift));
      };
      driftRafs.push(requestAnimationFrame(drift));
    });

    // 10. #concierge rotating gold word
    const nightWord = document.querySelector<HTMLElement>('[class*="Landing-module__"][class*="__lpNightWord"]');
    let nightInterval: ReturnType<typeof setInterval> | null = null;
    if (nightWord) {
      const words = [(nightWord.textContent || "").trim() || "families.", "guest lists.", "WhatsApp replies.", "every function."];
      let wi = 0;
      nightWord.style.display = "inline-block";
      nightWord.style.transition = "opacity 0.35s ease, transform 0.35s ease";
      nightInterval = setInterval(() => {
        nightWord.style.opacity = "0";
        nightWord.style.transform = "translateY(6px)";
        setTimeout(() => {
          wi = (wi + 1) % words.length;
          nightWord.textContent = words[wi];
          nightWord.style.opacity = "1";
          nightWord.style.transform = "translateY(0)";
        }, 360);
      }, 2800);
    }

    // 11. #features ChaosToOrder
    const chaosStage = document.querySelector<HTMLElement>('[class*="ChaosToOrder-module__"][class*="__stage"]');
    if (chaosStage) {
      const bubbles = Array.from(chaosStage.querySelectorAll<HTMLElement>('[class*="__bubble"]'));
      const card = chaosStage.querySelector<HTMLElement>('[class*="__card"]');
      const rows = Array.from(chaosStage.querySelectorAll<HTMLElement>('[class*="__rows"] li'));
      const targets = [
        { count: 142, ratio: 0.5 },
        { count: 198, ratio: 0.7 },
        { count: 248, ratio: 0.86 },
        { count: 284, ratio: 0.96 },
        { count: 261, ratio: 0.9 },
      ];
      let started = false;

      const runChaos = () => {
        if (started) return;
        started = true;
        setTimeout(() => {
          bubbles.forEach((b, i) => {
            b.style.transition = `opacity 0.8s ease ${i * 55}ms, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${i * 55}ms`;
            b.style.opacity = "0.18";
            b.style.transform = "scale(0.86) translateY(-8px)";
          });
          if (card) {
            card.style.transition = "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
            card.style.opacity = "1";
            card.style.transform = "none";
          }
          rows.forEach((li, idx) => {
            const t = targets[idx] || { count: 180, ratio: 0.65 };
            const bar = li.querySelector<HTMLElement>('[class*="__bar"] i');
            const numEl = li.querySelector("b");
            setTimeout(() => {
              li.style.transition = "opacity 0.45s ease, transform 0.45s ease";
              li.style.opacity = "1";
              li.style.transform = "translateX(0)";
              if (bar) {
                bar.style.transition = "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
                bar.style.transformOrigin = "left center";
                bar.style.transform = `scaleX(${t.ratio})`;
              }
              if (numEl) {
                const start = performance.now();
                const dur = 850;
                const stepNum = (now: number) => {
                  const p = Math.min(1, (now - start) / dur);
                  const eased = 1 - Math.pow(1 - p, 3);
                  numEl.textContent = String(Math.round(t.count * eased));
                  if (p < 1) requestAnimationFrame(stepNum);
                };
                requestAnimationFrame(stepNum);
              }
            }, 180 + idx * 110);
          });
        }, 550);
      };

      const checkChaos = () => {
        if (started) return;
        const r = chaosStage.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) runChaos();
      };
      window.addEventListener("scroll", checkChaos, { passive: true });
      checkChaos();
    }

    // 12. WhatsAppDemoFrame auto-height
    document.querySelectorAll<HTMLElement>('[class*="WhatsAppDemoFrame-module__"][class*="__box"]').forEach((box) => {
      const frame = box.querySelector("iframe");
      if (!frame) return;
      box.setAttribute("data-ready", "true");
      box.style.opacity = "1";

      const syncWaHeight = () => {
        try {
          const doc = frame.contentDocument;
          const h = doc?.documentElement ? Math.max(doc.documentElement.scrollHeight, 840) : 860;
          const scale = box.parentElement && box.parentElement.clientWidth < 430 ? box.parentElement.clientWidth / 430 : 1;
          frame.style.height = `${h}px`;
          frame.style.transform = scale < 1 ? `scale(${scale})` : "none";
          box.style.width = `${Math.round(430 * scale)}px`;
          box.style.height = `${Math.round(h * scale)}px`;
        } catch {
          frame.style.height = "860px";
          box.style.height = "860px";
        }
      };

      frame.addEventListener("load", syncWaHeight);
      window.addEventListener("resize", syncWaHeight, { passive: true });
      syncWaHeight();
      setTimeout(syncWaHeight, 600);
      setTimeout(syncWaHeight, 1500);
    });

    // 13. /features FeaturesTour chapter nav + Demos-module interactive scenes
    const chapterChips = Array.from(document.querySelectorAll<HTMLElement>('[class*="FeaturesTour-module__"][class*="__chapterChip"]'));
    if (chapterChips.length > 0) {
      const onCls =
        chapterChips.flatMap((c) => Array.from(c.classList)).find((c) => c.includes("chapterOn")) ||
        "FeaturesTour-module__JxaeSG__chapterOn";
      const chapters = Array.from(document.querySelectorAll<HTMLElement>('[class*="FeaturesTour-module__"][class*="__chapter"]'));
      const updateChapterNav = () => {
        const triggerY = window.innerHeight * 0.35;
        let activeIdx = 0;
        chapters.forEach((ch, idx) => {
          if (ch.getBoundingClientRect().top <= triggerY) activeIdx = idx;
        });
        chapterChips.forEach((chip, idx) => {
          if (idx === activeIdx) chip.classList.add(onCls);
          else chip.classList.remove(onCls);
        });
      };
      window.addEventListener("scroll", updateChapterNav, { passive: true });
      updateChapterNav();
    }

    // Scene toggles (Scene 1 & Scene 20)
    document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__toggle"]').forEach((t, idx) => {
      t.style.cursor = "pointer";
      t.addEventListener("click", () => {
        const onCls = Array.from(t.classList).find((c) => c.includes("toggleOn")) || "Demos-module__SSQI-q__toggleOn";
        const isOn = t.classList.contains(onCls);
        if (isOn) t.classList.remove(onCls);
        else t.classList.add(onCls);
        const miniBlocks = document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__miniBlock"]');
        if (miniBlocks[idx]) {
          miniBlocks[idx].style.transition = "opacity 0.3s ease, transform 0.3s ease";
          miniBlocks[idx].style.opacity = isOn ? "0.2" : "1";
        }
      });
    });

    // Scene 2 Font switcher + auto-cycle
    const fontNames = document.querySelector<HTMLElement>('[class*="Demos-module__"][class*="__fontNames"]');
    const fontChips = Array.from(document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__fontChips"] [class*="__chip"]'));
    const fontFamilies = ["var(--font-cormorant), Georgia, serif", "var(--font-cinzel), Georgia, serif", "var(--font-great-vibes), cursive", "var(--font-lato), sans-serif"];
    if (fontNames && fontChips.length > 0) {
      const chipOnCls = fontChips.flatMap((c) => Array.from(c.classList)).find((c) => c.includes("chipOn")) || "Demos-module__SSQI-q__chipOn";
      const setFontIdx = (idx: number) => {
        fontChips.forEach((c, i) => (i === idx ? c.classList.add(chipOnCls) : c.classList.remove(chipOnCls)));
        fontNames.style.transition = "opacity 0.25s ease";
        fontNames.style.fontFamily = fontFamilies[idx % fontFamilies.length];
      };
      fontChips.forEach((c, idx) => {
        c.style.cursor = "pointer";
        c.addEventListener("click", () => setFontIdx(idx));
      });
      let fi = 0;
      setInterval(() => {
        fi = (fi + 1) % fontChips.length;
        setFontIdx(fi);
      }, 2400);
    }

    // Auto-animate Demos-module scenes as they enter viewport (bars, feed, wishes, import rows, sort people, tick rows, alerts)
    document.querySelectorAll<HTMLElement>('[class*="FeaturesTour-module__"][class*="__sceneDemo"]').forEach((scene) => {
      let animated = false;
      const runScene = () => {
        if (animated) return;
        animated = true;
        scene.querySelectorAll<HTMLElement>('[class*="__wish"], [class*="__feedItem"], [class*="__previewRows"] > *, [class*="__person"], [class*="__tickRows"] > *, [class*="__room"]').forEach((item, i) => {
          item.style.opacity = "0";
          item.style.transform = "translateY(10px)";
          item.style.transition = `opacity 0.45s ease ${i * 110}ms, transform 0.45s ease ${i * 110}ms`;
          requestAnimationFrame(() => {
            item.style.opacity = "1";
            item.style.transform = "none";
          });
        });
        scene.querySelectorAll<HTMLElement>('[class*="__barTrack"] > *, [class*="__barHot"]').forEach((bar, i) => {
          const origW = bar.style.width || "78%";
          bar.style.width = "0%";
          bar.style.transition = `width 0.9s cubic-bezier(0.22,1,0.36,1) ${180 + i * 120}ms`;
          requestAnimationFrame(() => { bar.style.width = origW; });
        });
        scene.querySelectorAll<HTMLElement>('[class*="__alert"], [class*="__heartPop"], [class*="__replied"]').forEach((pop, i) => {
          pop.style.opacity = "0";
          pop.style.transform = "scale(0.9)";
          pop.style.transition = `opacity 0.5s ease ${350 + i * 120}ms, transform 0.5s cubic-bezier(0.22,1,0.36,1) ${350 + i * 120}ms`;
          requestAnimationFrame(() => {
            pop.style.opacity = "1";
            pop.style.transform = "scale(1)";
          });
        });
      };
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runScene();
            obs.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      obs.observe(scene);
    });

    // Filter / chip / fnChip / modeSwitch / pill / sendBtn interactivity
    document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__filter"]').forEach((chip) => {
      chip.style.cursor = "pointer";
      chip.addEventListener("click", () => {
        const parent = chip.parentElement;
        if (!parent) return;
        const activeCls = "Demos-module__SSQI-q__filterOn";
        parent.querySelectorAll<HTMLElement>("*").forEach((el) => el.classList.remove(activeCls));
        chip.classList.add(activeCls);
      });
    });

    document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__fnChip"]').forEach((fc) => {
      fc.style.cursor = "pointer";
      fc.addEventListener("click", () => fc.classList.toggle("Demos-module__SSQI-q__fnChipOff"));
    });

    document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__modeSwitch"]').forEach((ms) => {
      ms.style.cursor = "pointer";
      ms.addEventListener("click", () => ms.classList.toggle("Demos-module__SSQI-q__modeOn"));
    });

    document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__sendBtn"]').forEach((sb) => {
      sb.style.cursor = "pointer";
      sb.addEventListener("click", () => {
        sb.classList.add("Demos-module__SSQI-q__sendDone");
        const toast = sb.closest('[class*="sceneDemo"]')?.querySelector<HTMLElement>('[class*="__toast"]');
        if (toast) {
          toast.style.transition = "opacity 0.35s ease, transform 0.35s ease";
          toast.style.opacity = "1";
          toast.style.transform = "none";
        }
      });
    });

    // Gate open animation on scroll (Scene 15)
    document.querySelectorAll<HTMLElement>('[class*="Demos-module__"][class*="__gate"]').forEach((gate) => {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setTimeout(() => gate.classList.add("Demos-module__SSQI-q__gateOpen"), 450);
            obs.disconnect();
          }
        },
        { threshold: 0.3 }
      );
      obs.observe(gate);
    });

    // RollingChat staggered bubble reveal
    document.querySelectorAll<HTMLElement>('[class*="RollingChat-module__"][class*="__body"]').forEach((chatBody) => {
      const bubbles = Array.from(chatBody.querySelectorAll<HTMLElement>('[class*="__bubble"]'));
      bubbles.forEach((b, i) => {
        b.style.opacity = "0";
        b.style.transform = "translateY(10px)";
        b.style.transition = "opacity 0.45s ease, transform 0.45s ease";
        setTimeout(() => {
          b.style.opacity = "1";
          b.style.transform = "none";
        }, 300 + i * 380);
      });
    });

    return () => {
      faqBtns.forEach((b) => b.removeEventListener("click", onFaqClick));
      anchorLinks.forEach((l) => l.removeEventListener("click", onAnchorClick));
      if (menuBtn) menuBtn.removeEventListener("click", onMenuClick);
      if (sheetRo) sheetRo.disconnect();
      if (railRaf) cancelAnimationFrame(railRaf);
      if (journeyRaf) cancelAnimationFrame(journeyRaf);
      driftRafs.forEach((id) => cancelAnimationFrame(id));
      if (nightInterval) clearInterval(nightInterval);
    };
  }, []);

  return (
    <>
      {extraCss.map((href) => (
        <link key={href} rel="stylesheet" href={withBase(href)} />
      ))}
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
