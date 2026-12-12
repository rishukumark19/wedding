// Lightweight client-side interactions & animations for Wedence pages
document.addEventListener('DOMContentLoaded', () => {
  // 1. FAQ / Accordion toggles
  document.querySelectorAll('button[aria-expanded]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const controlsId = btn.getAttribute('aria-controls');
      const panel = controlsId ? document.getElementById(controlsId) : btn.nextElementSibling;
      if (panel) {
        panel.hidden = expanded;
        panel.style.display = expanded ? '' : 'block';
      }
    });
  });

  // 2. Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      const id = href.replace(/^\/?#/, '');
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + id);
      }
    });
  });

  // 3. Scroll-reveal observer for sections & SplitWords text
  const wordSelector = '[class*="SplitWords-module__"][class*="__word"]';
  const revealWordsInContainer = (container) => {
    const words = container.matches && container.matches(wordSelector)
      ? [container]
      : Array.from((container || document).querySelectorAll(wordSelector));
    words.forEach((word, i) => {
      word.style.transition = `opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(i * 35, 450)}ms, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${Math.min(i * 35, 450)}ms`;
      word.style.opacity = '1';
      word.style.transform = 'none';
    });
  };

  revealWordsInContainer(document);

  // Reveal any other text/content blocks stuck at opacity: 0 (across home & subpages)
  document.querySelectorAll('main section *, main [data-reveal]').forEach((el) => {
    if (el.getAttribute('aria-hidden') === 'true') return;
    if (el.className && typeof el.className === 'string') {
      if (el.className.includes('dotLabel') || el.className.includes('ChaosToOrder-module__')) return;
    }
    if (getComputedStyle(el).opacity === '0') {
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      el.style.opacity = '1';
      if (getComputedStyle(el).transform !== 'none') {
        el.style.transform = 'none';
      }
    }
  });

  const sections = document.querySelectorAll('section[id], [data-animate], ' + wordSelector);
  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-inview', 'true');
            entry.target.classList.add('in-view');
            revealWordsInContainer(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 4. ScrollRail progress (--p), dot positions (--at), petal rotation, data-dark, and click-to-scroll
  const rail = document.querySelector('[class*="ScrollRail-module__"][class*="__rail"]');
  if (rail) {
    const fill = rail.querySelector('[class*="__fill"]');
    const bead = rail.querySelector('[class*="__bead"]');
    const dots = Array.from(rail.querySelectorAll('[class*="__dot"]'));
    const pctEl = rail.querySelector('[class*="__pct"]') || Array.from(rail.querySelectorAll('span, div')).find(
      (el) => el.children.length === 0 && /^\d+%$/.test(el.textContent.trim())
    );
    const sectionIds = ['top', 'demos', 'features', 'whatsapp', 'how', 'day', 'stories', 'concierge', 'pricing', 'faq', 'start'];
    const sectionEls = sectionIds.map((id) => document.getElementById(id));

    // Clear any non-CSS overrides so native CSS --p and --at drive fill, bead, and rotating petals
    if (fill) fill.style.height = '';
    if (bead) bead.style.top = '';

    const getSectionDocTops = () => {
      const tops = [];
      sectionEls.forEach((sec, idx) => {
        if (!sec) {
          tops.push(idx === 0 ? 0 : (tops[idx - 1] || 0));
          return;
        }
        // Temporarily unstick to read true layout offsetTop
        const prevPos = sec.style.position;
        sec.style.position = 'static';
        const top = sec.getBoundingClientRect().top + (window.scrollY || document.documentElement.scrollTop);
        sec.style.position = prevPos;
        tops.push(Math.max(0, top));
      });
      return tops;
    };

    let sectionTops = getSectionDocTops();
    const layoutDots = () => {
      sectionTops = getSectionDocTops();
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      dots.forEach((dot, idx) => {
        const at = idx === 0 ? 0 : Math.min(1, Math.max(0, (sectionTops[idx] || 0) / maxScroll));
        dot.style.setProperty('--at', String(at));
      });
    };

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        layoutDots();
        window.scrollTo({ top: sectionTops[idx] || 0, behavior: 'smooth' });
      });
    });

    const updateRail = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, scrollTop / maxScroll));
      const pct = Math.round(p * 100);

      rail.style.setProperty('--p', String(p));
      if (pctEl) pctEl.textContent = pct + '%';

      let activeIdx = 0;
      const triggerY = scrollTop + window.innerHeight * 0.35;
      sectionTops.forEach((top, idx) => {
        if (top <= triggerY) activeIdx = idx;
      });

      const activeSec = sectionEls[activeIdx];
      if (activeSec) {
        const cls = activeSec.className || '';
        const isDark = cls.includes('sheet--ink') || cls.includes('lpNight') || cls.includes('lpFinal') || activeSec.id === 'concierge' || activeSec.id === 'start';
        if (isDark) rail.setAttribute('data-dark', '');
        else rail.removeAttribute('data-dark');
      }

      dots.forEach((dot, idx) => {
        if (idx < activeIdx) {
          dot.setAttribute('data-state', 'past');
          dot.removeAttribute('aria-current');
        } else if (idx === activeIdx) {
          dot.setAttribute('data-state', 'active');
          dot.setAttribute('aria-current', 'true');
        } else {
          dot.setAttribute('data-state', 'next');
          dot.removeAttribute('aria-current');
        }
      });
    };

    layoutDots();
    window.addEventListener('resize', () => { layoutDots(); updateRail(); }, { passive: true });
    window.addEventListener('scroll', updateRail, { passive: true, capture: true });
    let lastY = -1;
    const tickRail = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      if (y !== lastY) {
        lastY = y;
        updateRail();
      }
      requestAnimationFrame(tickRail);
    };
    requestAnimationFrame(tickRail);
    updateRail();
  }

  // 4b. Fix tall sticky .sheet sections so their full content scrolls into view before the next sheet covers them
  const sheets = Array.from(document.querySelectorAll('[class*="Landing-module__"][class*="__sheet"]'));
  const updateStickySheets = () => {
    sheets.forEach((sheet) => {
      const h = sheet.offsetHeight;
      if (h > window.innerHeight) {
        sheet.style.top = `${window.innerHeight - h}px`;
      } else {
        sheet.style.top = '0px';
      }
    });
  };
  updateStickySheets();
  window.addEventListener('resize', updateStickySheets, { passive: true });
  if ('ResizeObserver' in window && sheets.length > 0) {
    const ro = new ResizeObserver(updateStickySheets);
    sheets.forEach((s) => ro.observe(s));
  }

  // 4c. Eager-load carousel/offscreen lazy images so horizontal swipes never show blank frames
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.loading = 'eager';
  });

  // 5. #how ("From save-the-date to the last goodbye") JourneyThread scroll animation
  const journeyBody = document.querySelector('[class*="JourneyThread-module__"][class*="__body"]');
  if (journeyBody) {
    const track = journeyBody.querySelector('[class*="__track"]');
    const thread = journeyBody.querySelector('[class*="__thread"]');
    const tip = journeyBody.querySelector('[class*="__tip"]');
    const stations = Array.from(journeyBody.querySelectorAll('[class*="__station"]'));

    const updateJourney = () => {
      const bodyRect = journeyBody.getBoundingClientRect();
      const trackHeight = track ? track.offsetHeight : bodyRect.height;
      const triggerY = window.innerHeight * 0.88;
      const tipY = window.innerHeight * 0.85;
      const progress = Math.min(1, Math.max(0, (tipY - bodyRect.top) / Math.max(1, bodyRect.height)));

      if (thread) {
        thread.style.transformOrigin = 'top center';
        thread.style.transform = `scaleY(${progress})`;
      }
      if (tip) {
        tip.style.transform = `translateY(${progress * trackHeight}px)`;
      }

      stations.forEach((st) => {
        const stRect = st.getBoundingClientRect();
        const active = stRect.top <= triggerY;
        st.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
        st.style.opacity = active ? '1' : '0.25';
        st.style.transform = active ? 'translateX(0)' : 'translateX(18px)';

        const beadFill = st.querySelector('[class*="__beadFill"]');
        const beadRing = st.querySelector('[class*="__beadRing"]');
        if (beadFill) {
          beadFill.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
          beadFill.style.opacity = active ? '1' : '0';
          beadFill.style.transform = active ? 'scale(1)' : 'scale(0)';
        }
        if (beadRing) {
          beadRing.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
          beadRing.style.opacity = active ? '1' : '0';
          beadRing.style.transform = active ? 'scale(1)' : 'scale(0.6)';
        }

        st.querySelectorAll('[class*="__you"], [class*="__team"]').forEach((lane) => {
          lane.style.transition = 'opacity 0.45s ease 0.08s, transform 0.45s ease 0.08s';
          lane.style.opacity = active ? '1' : '0';
          lane.style.transform = active ? 'translateY(0)' : 'translateY(10px)';
        });
      });
    };

    window.addEventListener('scroll', updateJourney, { passive: true, capture: true });
    let lastBodyTop = null;
    const tickJourney = () => {
      const top = journeyBody.getBoundingClientRect().top;
      if (top !== lastBodyTop) {
        lastBodyTop = top;
        updateJourney();
      }
      requestAnimationFrame(tickJourney);
    };
    requestAnimationFrame(tickJourney);
    updateJourney();
  }

  // 6. #top Hero "Tap to open the invite" button -> mount live /eur1 iframe inside the phone
  document.querySelectorAll('button').forEach((btn) => {
    if (btn.textContent && btn.textContent.toLowerCase().includes('tap to open the invite')) {
      btn.addEventListener('click', () => {
        const container = btn.parentElement;
        if (container && !container.querySelector('iframe')) {
          const base = location.pathname.startsWith('/wedence-wedding-website') ? '/wedence-wedding-website' : '';
          const iframe = document.createElement('iframe');
          iframe.src = `${base}/eur1`;
          iframe.title = 'Live wedding invitation demo';
          iframe.style.cssText = 'width:100%;height:100%;border:0;position:absolute;inset:0;z-index:20;border-radius:inherit;background:#0d1323;';
          container.appendChild(iframe);
        }
        btn.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
        setTimeout(() => { btn.style.display = 'none'; }, 360);
      });
    }
  });

  // 6b. /eur1 (and bellagio) curtain open fallback when "TAP TO OPEN THE INVITATION" is clicked
  document.querySelectorAll('button').forEach((btn) => {
    if (btn.textContent && btn.textContent.toLowerCase().includes('tap to open the invitation')) {
      btn.addEventListener('click', () => {
        const left = document.querySelector('[class*="curtainLeft"]');
        const right = document.querySelector('[class*="curtainRight"]');
        if (left) {
          left.style.transition = 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
          left.style.transform = 'translateX(-100%)';
        }
        if (right) {
          right.style.transition = 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)';
          right.style.transform = 'translateX(100%)';
        }
        btn.style.transition = 'opacity 0.4s ease';
        btn.style.opacity = '0';
        btn.style.pointerEvents = 'none';
        const curtainWrap = btn.closest('[class*="curtain"]');
        if (curtainWrap) {
          curtainWrap.style.pointerEvents = 'none';
          setTimeout(() => { curtainWrap.style.display = 'none'; }, 900);
        }
        document.querySelectorAll('main *, section *').forEach((el) => {
          if (getComputedStyle(el).opacity === '0') {
            el.style.transition = 'opacity 0.6s ease';
            el.style.opacity = '1';
          }
        });
      });
    }
  });

  // 7. #demos & #stories DriftRail auto-drift + click-and-drag
  document.querySelectorAll('[class*="DriftRail-module__"][class*="__rail"]').forEach((rail) => {
    let paused = false;
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;

    rail.addEventListener('mouseenter', () => { paused = true; });
    rail.addEventListener('mouseleave', () => { paused = false; isDragging = false; rail.removeAttribute('data-dragging'); });
    rail.addEventListener('touchstart', () => { paused = true; }, { passive: true });
    rail.addEventListener('touchend', () => { setTimeout(() => { paused = false; }, 1200); }, { passive: true });

    rail.addEventListener('mousedown', (e) => {
      isDragging = true;
      paused = true;
      startX = e.pageX - rail.offsetLeft;
      startScroll = rail.scrollLeft;
      rail.setAttribute('data-dragging', 'true');
    });
    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      paused = false;
      rail.removeAttribute('data-dragging');
    });
    rail.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - rail.offsetLeft;
      rail.scrollLeft = startScroll - (x - startX) * 1.2;
    });

    let dir = 1;
    let accum = 0;
    const drift = () => {
      if (!paused && !isDragging && rail.scrollWidth > rail.clientWidth) {
        accum += 0.45 * dir;
        if (Math.abs(accum) >= 1) {
          const step = Math.trunc(accum);
          accum -= step;
          rail.scrollLeft += step;
          if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2) dir = -1;
          else if (rail.scrollLeft <= 1) dir = 1;
        }
      }
      requestAnimationFrame(drift);
    };
    requestAnimationFrame(drift);
  });

  // 8. #concierge rotating gold word
  const nightWord = document.querySelector('[class*="Landing-module__"][class*="__lpNightWord"]');
  if (nightWord) {
    const words = [nightWord.textContent.trim() || 'families.', 'guest lists.', 'WhatsApp replies.', 'every function.'];
    let wi = 0;
    nightWord.style.display = 'inline-block';
    nightWord.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    setInterval(() => {
      nightWord.style.opacity = '0';
      nightWord.style.transform = 'translateY(6px)';
      setTimeout(() => {
        wi = (wi + 1) % words.length;
        nightWord.textContent = words[wi];
        nightWord.style.opacity = '1';
        nightWord.style.transform = 'translateY(0)';
      }, 360);
    }, 2800);
  }

  // 9. #features ChaosToOrder ("Questions from the family WhatsApp group, turned into one headcount per function")
  const chaosStage = document.querySelector('[class*="ChaosToOrder-module__"][class*="__stage"]');
  if (chaosStage) {
    const bubbles = Array.from(chaosStage.querySelectorAll('[class*="__bubble"]'));
    const card = chaosStage.querySelector('[class*="__card"]');
    const rows = Array.from(chaosStage.querySelectorAll('[class*="__rows"] li'));
    const targets = [
      { count: 142, ratio: 0.50 },
      { count: 198, ratio: 0.70 },
      { count: 248, ratio: 0.86 },
      { count: 284, ratio: 0.96 },
      { count: 261, ratio: 0.90 },
    ];
    let started = false;

    const runChaosToOrder = () => {
      if (started) return;
      started = true;

      setTimeout(() => {
        bubbles.forEach((b, i) => {
          b.style.transition = `opacity 0.8s ease ${i * 55}ms, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${i * 55}ms`;
          b.style.opacity = '0.18';
          b.style.transform = 'scale(0.86) translateY(-8px)';
        });

        if (card) {
          card.style.transition = 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
          card.style.opacity = '1';
          card.style.transform = 'none';
        }

        rows.forEach((li, idx) => {
          const t = targets[idx] || { count: 180, ratio: 0.65 };
          const bar = li.querySelector('[class*="__bar"] i');
          const numEl = li.querySelector('b');
          const delay = 180 + idx * 110;

          setTimeout(() => {
            li.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
            li.style.opacity = '1';
            li.style.transform = 'translateX(0)';
            if (bar) {
              bar.style.transition = 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)';
              bar.style.transformOrigin = 'left center';
              bar.style.transform = `scaleX(${t.ratio})`;
            }
            if (numEl) {
              const start = performance.now();
              const dur = 850;
              const stepNum = (now) => {
                const p = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - p, 3);
                numEl.textContent = String(Math.round(t.count * eased));
                if (p < 1) requestAnimationFrame(stepNum);
              };
              requestAnimationFrame(stepNum);
            }
          }, delay);
        });
      }, 650);
    };

    const checkChaos = () => {
      if (started) return;
      const r = chaosStage.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
        runChaosToOrder();
      }
    };
    window.addEventListener('scroll', checkChaos, { passive: true });
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runChaosToOrder();
            obs.disconnect();
          }
        },
        { threshold: 0.05 }
      );
      obs.observe(chaosStage);
    }
    checkChaos();
  }

  // 9b. #whatsapp WhatsAppDemoFrame auto-height so bottom of phone + status pill are never cropped
  document.querySelectorAll('[class*="WhatsAppDemoFrame-module__"][class*="__box"]').forEach((box) => {
    const frame = box.querySelector('iframe');
    if (!frame) return;
    box.setAttribute('data-ready', 'true');
    box.style.opacity = '1';

    const syncWaHeight = () => {
      try {
        const doc = frame.contentDocument;
        const h = doc && doc.documentElement ? Math.max(doc.documentElement.scrollHeight, 840) : 860;
        const scale = box.parentElement && box.parentElement.clientWidth < 430
          ? box.parentElement.clientWidth / 430
          : 1;
        frame.style.height = h + 'px';
        frame.style.transform = scale < 1 ? `scale(${scale})` : 'none';
        box.style.width = Math.round(430 * scale) + 'px';
        box.style.height = Math.round(h * scale) + 'px';
      } catch {
        frame.style.height = '860px';
        box.style.height = '860px';
      }
    };

    frame.addEventListener('load', syncWaHeight);
    window.addEventListener('resize', syncWaHeight, { passive: true });
    syncWaHeight();
    setTimeout(syncWaHeight, 600);
    setTimeout(syncWaHeight, 1500);
  });
});
