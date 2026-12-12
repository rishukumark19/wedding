// Complete animation engine for /features (10 Hero Tiles + 21 sceneDemo loops)

export function initFeaturesAnimations(): () => void {
  const hero = document.querySelector('[class*="FeaturesTour-module__"][class*="__hero"]');
  if (!hero) return () => {};

  const timers: number[] = [];
  const intervals: number[] = [];
  const addInterval = (fn: () => void, ms: number) => {
    const id = window.setInterval(fn, ms);
    intervals.push(id);
    return id;
  };
  const addTimeout = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  };

  // 0. Chapter Nav scroll highlight
  const chapterChips = Array.from(document.querySelectorAll<HTMLElement>('a[class*="FeaturesTour-module__"][class*="__chapterChip"]'));
  const chapters = Array.from(document.querySelectorAll<HTMLElement>('section[id]')).filter((s) =>
    s.className.includes("__chapter")
  );
  const onCls = "FeaturesTour-module__JxaeSG__chapterOn";
  const updateChapterNav = () => {
    const triggerY = window.innerHeight * 0.35;
    let activeIdx = 0;
    chapters.forEach((ch, idx) => {
      if (ch.getBoundingClientRect().top <= triggerY) activeIdx = idx;
    });
    chapterChips.forEach((c, idx) => c.classList.toggle(onCls, idx === activeIdx));
  };
  window.addEventListener("scroll", updateChapterNav, { passive: true });
  updateChapterNav();

  // 1. Hero Tiles cycle (only the 10 <a> tiles, every 880ms)
  const tiles = Array.from(hero.querySelectorAll<HTMLElement>('a[class*="FeaturesTour-module__"][class*="__tile"]'));
  if (tiles.length > 0) {
    let tileIdx = tiles.findIndex((t) => t.className.includes("tileLit"));
    if (tileIdx < 0) tileIdx = 0;
    addInterval(() => {
      tiles.forEach((t, i) => t.classList.toggle("FeaturesTour-module__JxaeSG__tileLit", i === tileIdx));
      tileIdx = (tileIdx + 1) % tiles.length;
    }, 880);
  }

  const scenes = Array.from(document.querySelectorAll<HTMLElement>('[class*="FeaturesTour-module__"][class*="__sceneDemo"]'));

  // Demo 1: Sections reorder + toggles + miniBlocks (scenes[0])
  if (scenes[0]) {
    const toggles = Array.from(scenes[0].querySelectorAll<HTMLElement>('[class*="__toggle"]'));
    const miniBlocks = Array.from(scenes[0].querySelectorAll<HTMLElement>('[class*="__miniBlock"]'));
    const rows = Array.from(scenes[0].querySelectorAll<HTMLElement>('[class*="__secRow"]'));
    let step = 0;
    addInterval(() => {
      step = (step + 1) % 4;
      const targetIdx = (step + 2) % Math.max(1, toggles.length);
      const t = toggles[targetIdx];
      if (t) {
        const isOn = t.classList.toggle("Demos-module__SSQI-q__toggleOn");
        if (miniBlocks[targetIdx]) {
          miniBlocks[targetIdx].style.transition = "opacity 0.35s ease, transform 0.35s ease";
          miniBlocks[targetIdx].style.opacity = isOn ? "1" : "0.18";
        }
      }
      if (rows[1] && rows[2]) {
        const swap = step % 2 === 1;
        rows[1].style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
        rows[2].style.transition = "transform 0.5s cubic-bezier(0.22,1,0.36,1)";
        rows[1].style.transform = swap ? "translateY(105%)" : "none";
        rows[2].style.transform = swap ? "translateY(-105%)" : "none";
      }
    }, 1800);
  }

  // Demo 2: Typography switcher (scenes[1])
  if (scenes[1]) {
    const fontNames = scenes[1].querySelector<HTMLElement>('[class*="__fontNames"]');
    const chips = Array.from(scenes[1].querySelectorAll<HTMLElement>('[class*="__chip"]'));
    const families = [
      { ff: "var(--font-great-vibes), cursive", fs: "normal", sz: "110%" },
      { ff: "var(--font-cormorant), Georgia, serif", fs: "normal", sz: "100%" },
      { ff: "var(--font-cinzel), Georgia, serif", fs: "normal", sz: "86%" },
      { ff: "var(--font-lato), sans-serif", fs: "normal", sz: "84%" },
      { ff: "Georgia, serif", fs: "italic", sz: "92%" },
    ];
    let fi = 0;
    const applyFont = (idx: number) => {
      chips.forEach((c, i) => c.classList.toggle("Demos-module__SSQI-q__chipOn", i === idx));
      if (fontNames) {
        fontNames.style.transition = "opacity 0.22s ease, transform 0.22s ease";
        fontNames.style.opacity = "0";
        fontNames.style.transform = "translateY(-12px)";
        addTimeout(() => {
          const f = families[idx % families.length];
          fontNames.style.fontFamily = f.ff;
          fontNames.style.fontStyle = f.fs;
          fontNames.style.fontSize = f.sz;
          fontNames.style.transform = "translateY(12px)";
          requestAnimationFrame(() => {
            fontNames.style.opacity = "1";
            fontNames.style.transform = "translateY(0)";
          });
        }, 230);
      }
    };
    chips.forEach((c, idx) => {
      c.style.cursor = "pointer";
      c.addEventListener("click", () => applyFont(idx));
    });
    addInterval(() => {
      fi = (fi + 1) % Math.max(1, chips.length);
      applyFont(fi);
    }, 2200);
  }

  // Demo 3: Family WhatsApp share card staggered replies (scenes[2])
  if (scenes[2]) {
    const bubbles = Array.from(scenes[2].querySelectorAll<HTMLElement>('[class*="__waBubble"]'));
    const runWa = () => {
      bubbles.forEach((b, i) => {
        if (i === 0) return;
        b.style.transition = "none";
        b.style.opacity = "0";
        b.style.transform = "translateY(14px)";
        addTimeout(() => {
          b.style.transition = "opacity 0.45s ease, transform 0.45s ease";
          b.style.opacity = "1";
          b.style.transform = "none";
        }, 700 + i * 900);
      });
    };
    runWa();
    addInterval(runWa, 4800);
  }

  // Demo 4: Live Blessings Wall + heartPop (scenes[3])
  if (scenes[3]) {
    const wishes = Array.from(scenes[3].querySelectorAll<HTMLElement>('[class*="__wish"]'));
    const heart = scenes[3].querySelector<HTMLElement>('[class*="__heartPop"]');
    let wStep = 0;
    const runWall = () => {
      wStep = (wStep + 1) % Math.max(1, wishes.length);
      wishes.forEach((w, i) => {
        w.style.transition = "opacity 0.45s ease, transform 0.45s ease";
        const isTop = i === wStep;
        w.style.opacity = isTop ? "1" : i === (wStep + wishes.length - 1) % wishes.length ? "0.6" : "0.95";
        w.style.transform = isTop ? "scale(1.01)" : "none";
      });
      if (heart) {
        heart.style.transition = "transform 0.45s ease, opacity 0.45s ease";
        heart.style.opacity = "1";
        heart.style.transform = "scale(1.25)";
        addTimeout(() => {
          heart.style.opacity = "0";
          heart.style.transform = "scale(0.85)";
        }, 600);
      }
    };
    addInterval(runWall, 2600);
  }

  // Demo 5: Interactive RSVP Form loop (scenes[4])
  if (scenes[4]) {
    const rows = Array.from(scenes[4].querySelectorAll<HTMLElement>('[class*="__fnRow"]'));
    const sendBtn = scenes[4].querySelector<HTMLElement>('[class*="__sendBtn"]');
    const toast = scenes[4].querySelector<HTMLElement>('[class*="__toast"]');
    const stepper = scenes[4].querySelector<HTMLElement>('[class*="__stepper"]');
    const runRsvp = () => {
      rows.forEach((r) => {
        r.querySelectorAll<HTMLElement>('[class*="__pill"]').forEach((p) => {
          p.classList.remove("Demos-module__SSQI-q__pillYes", "Demos-module__SSQI-q__pillNo");
        });
      });
      if (sendBtn) {
        sendBtn.classList.remove("Demos-module__SSQI-q__sendDone");
        sendBtn.textContent = "Send reply";
      }
      if (toast) {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(8px)";
      }
      if (stepper) stepper.textContent = "Guests: 2";

      rows.forEach((r, i) => {
        addTimeout(() => {
          const pills = r.querySelectorAll<HTMLElement>('[class*="__pill"]');
          const pickNo = i === rows.length - 1;
          const target = pickNo ? pills[1] : pills[0];
          if (target) {
            target.classList.add(pickNo ? "Demos-module__SSQI-q__pillNo" : "Demos-module__SSQI-q__pillYes");
          }
        }, 500 + i * 450);
      });

      addTimeout(() => {
        if (stepper) stepper.textContent = "Guests: 3";
      }, 2400);

      addTimeout(() => {
        if (sendBtn) {
          sendBtn.classList.add("Demos-module__SSQI-q__sendDone");
          sendBtn.textContent = "Sent";
        }
        if (toast) {
          toast.style.transition = "opacity 0.4s ease, transform 0.4s ease";
          toast.style.opacity = "1";
          toast.style.transform = "none";
        }
      }, 2900);
    };
    runRsvp();
    addInterval(runRsvp, 5600);
  }

  // Demo 6: Live Per-Function Headcount Bars + feedItem (scenes[5])
  if (scenes[5]) {
    const bars = Array.from(scenes[5].querySelectorAll<HTMLElement>('[class*="__barTrack"] > *, [class*="__barHot"]'));
    const feedItems = Array.from(scenes[5].querySelectorAll<HTMLElement>('[class*="__feedItem"]'));
    const runBars = () => {
      bars.forEach((b, i) => {
        b.style.transition = "none";
        b.style.transformOrigin = "left center";
        b.style.transform = "scaleX(0.35)";
        addTimeout(() => {
          b.style.transition = `transform 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 120}ms`;
          b.style.transform = "scaleX(1)";
        }, 120);
      });
      feedItems.forEach((f, i) => {
        f.style.transition = "none";
        f.style.opacity = "0";
        f.style.transform = "translateY(8px)";
        addTimeout(() => {
          f.style.transition = "opacity 0.4s ease, transform 0.4s ease";
          f.style.opacity = "1";
          f.style.transform = "none";
        }, 400 + i * 650);
      });
    };
    runBars();
    addInterval(runBars, 5000);
  }

  // Demo 7: Mode Toggle (scenes[6])
  if (scenes[6]) {
    const ms = scenes[6].querySelector<HTMLElement>('[class*="__modeSwitch"]');
    const fnRows = Array.from(scenes[6].querySelectorAll<HTMLElement>('[class*="__fnRow"]'));
    if (ms) {
      let simple = false;
      const applyMode = () => {
        ms.classList.toggle("Demos-module__SSQI-q__modeOn", simple);
        fnRows.forEach((r, i) => {
          if (i > 0) {
            r.style.transition = "opacity 0.35s ease, max-height 0.35s ease";
            r.style.opacity = simple ? "0" : "1";
            r.style.maxHeight = simple ? "0px" : "60px";
            r.style.overflow = "hidden";
          }
        });
      };
      ms.style.cursor = "pointer";
      ms.addEventListener("click", () => {
        simple = !simple;
        applyMode();
      });
      addInterval(() => {
        simple = !simple;
        applyMode();
      }, 3200);
    }
  }

  // Demo 8: Excel / Sheets Paste -> Guest Import (scenes[7])
  if (scenes[7]) {
    const codeLines = Array.from(scenes[7].querySelectorAll<HTMLElement>("code, [class*='__sheetPaste'] > *"));
    const previewRows = Array.from(scenes[7].querySelectorAll<HTMLElement>('[class*="__previewRows"] > *'));
    const sum = scenes[7].querySelector<HTMLElement>('[class*="__importSum"]');
    const runImport = () => {
      [...codeLines, ...previewRows].forEach((el) => {
        el.style.transition = "none";
        el.style.opacity = "0";
        el.style.transform = "translateY(8px)";
      });
      if (sum) sum.style.opacity = "0";

      const max = Math.max(codeLines.length, previewRows.length);
      for (let i = 0; i < max; i++) {
        addTimeout(() => {
          if (codeLines[i]) {
            codeLines[i].style.transition = "opacity 0.35s ease, transform 0.35s ease";
            codeLines[i].style.opacity = "1";
            codeLines[i].style.transform = "none";
          }
          if (previewRows[i]) {
            previewRows[i].style.transition = "opacity 0.35s ease, transform 0.35s ease";
            previewRows[i].style.opacity = "1";
            previewRows[i].style.transform = "none";
          }
        }, 350 + i * 480);
      }
      addTimeout(() => {
        if (sum) {
          sum.style.transition = "opacity 0.4s ease";
          sum.style.opacity = "1";
        }
      }, 550 + max * 480);
    };
    runImport();
    addInterval(runImport, 5500);
  }

  // Demo 9: Guest Grouping vs Everyone (scenes[8])
  if (scenes[8]) {
    const people = Array.from(scenes[8].querySelectorAll<HTMLElement>('[class*="__person"]'));
    let grouped = true;
    addInterval(() => {
      grouped = !grouped;
      people.forEach((p, i) => {
        p.style.transition = `transform 0.55s cubic-bezier(0.22,1,0.36,1) ${i * 30}ms`;
        p.style.transform = grouped ? "none" : `translateY(${(i % 2 === 0 ? -1 : 1) * 4}px) scale(0.97)`;
      });
    }, 2800);
  }

  // Demo 10: Group-Scoped Invite Links (scenes[9])
  if (scenes[9]) {
    const cards = Array.from(scenes[9].querySelectorAll<HTMLElement>('[class*="__linkCard"]'));
    let ci = 0;
    addInterval(() => {
      ci = (ci + 1) % Math.max(1, cards.length);
      cards.forEach((c, i) => {
        c.style.transition = "opacity 0.45s ease, transform 0.45s ease";
        c.style.opacity = i === ci ? "1" : "0.65";
        c.style.transform = i === ci ? "scale(1.02)" : "scale(0.98)";
      });
    }, 2400);
  }

  // Demo 12: Filtered WhatsApp Broadcast Sender (scenes[11])
  if (scenes[11]) {
    const filters = Array.from(scenes[11].querySelectorAll<HTMLElement>('[class*="__filter"]'));
    const sendBar = scenes[11].querySelector<HTMLElement>('[class*="__sendBar"]');
    const runBroadcast = () => {
      filters.forEach((f, i) => f.classList.toggle("Demos-module__SSQI-q__filterOn", i === 0));
      if (sendBar) {
        sendBar.style.transition = "none";
        sendBar.style.transformOrigin = "left center";
        sendBar.style.transform = "scaleX(0.2)";
      }
      filters.slice(1, 4).forEach((f, i) => {
        addTimeout(() => {
          f.classList.add("Demos-module__SSQI-q__filterOn");
        }, 700 + i * 650);
      });
      addTimeout(() => {
        if (sendBar) {
          sendBar.style.transition = "transform 1.1s cubic-bezier(0.22,1,0.36,1)";
          sendBar.style.transform = "scaleX(1)";
        }
      }, 2500);
    };
    runBroadcast();
    addInterval(runBroadcast, 5200);
  }

  // Demo 13: Delivery & Read Receipts (scenes[12])
  if (scenes[12]) {
    const rows = Array.from(scenes[12].querySelectorAll<HTMLElement>('[class*="__tickRows"] > *'));
    const runTicks = () => {
      rows.forEach((r, i) => {
        const replied = r.querySelector<HTMLElement>('[class*="__replied"]');
        const tick = r.querySelector<HTMLElement>('[class*="__tickState"]');
        if (replied) replied.style.opacity = "0";
        if (tick) tick.classList.remove("Demos-module__SSQI-q__tickRead");
        addTimeout(() => {
          if (tick) tick.classList.add("Demos-module__SSQI-q__tickRead");
          if (replied) {
            replied.style.transition = "opacity 0.35s ease";
            replied.style.opacity = "1";
          }
        }, 500 + i * 480);
      });
    };
    runTicks();
    addInterval(runTicks, 4800);
  }

  // Demo 14: RollingChat Day-Of Broadcasts (scenes[13])
  if (scenes[13]) {
    const bubbles = Array.from(scenes[13].querySelectorAll<HTMLElement>('[class*="__bubble"]'));
    const runChat = () => {
      bubbles.forEach((b, i) => {
        b.style.transition = "none";
        b.style.opacity = "0";
        b.style.transform = "translateY(12px)";
        addTimeout(() => {
          b.style.transition = "opacity 0.45s ease, transform 0.45s ease";
          b.style.opacity = "1";
          b.style.transform = "none";
        }, 350 + i * 850);
      });
    };
    runChat();
    addInterval(runChat, 5200);
  }

  // Demo 15: Phone-Number Gated Invite
  const gate = document.querySelector<HTMLElement>('[class*="Demos-module__"][class*="__gate"]');
  if (gate) {
    let open = true;
    addInterval(() => {
      open = !open;
      gate.classList.toggle("Demos-module__SSQI-q__gateOpen", open);
    }, 2600);
  }

  // Demo 16: Hotel Room Allotment (scenes[15])
  if (scenes[15]) {
    const rooms = Array.from(scenes[15].querySelectorAll<HTMLElement>('[class*="__room"]'));
    const btn = scenes[15].querySelector<HTMLElement>('[class*="__miniBtn"]');
    const runRooms = () => {
      rooms.forEach((r, i) => {
        r.style.transition = "none";
        r.style.opacity = "0.25";
        addTimeout(() => {
          r.style.transition = "opacity 0.35s ease, transform 0.35s ease";
          r.style.opacity = "1";
        }, 400 + i * 420);
      });
      if (btn) {
        btn.style.opacity = "0.35";
        addTimeout(() => {
          btn.style.transition = "opacity 0.35s ease";
          btn.style.opacity = "1";
        }, 400 + rooms.length * 420);
      }
    };
    runRooms();
    addInterval(runRooms, 4800);
  }

  // Demo 17: Wedding Pass + Live Arrivals (scenes[16])
  if (scenes[16]) {
    const pass = scenes[16].querySelector<HTMLElement>('[class*="__mockPass"]');
    const rows = Array.from(scenes[16].querySelectorAll<HTMLElement>('[class*="__mockRow"]'));
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          if (pass) {
            pass.style.transition = "transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease";
            pass.style.opacity = "1";
            pass.style.transform = "none";
          }
          rows.forEach((r, i) => {
            r.style.transition = `opacity 0.45s ease ${200 + i * 160}ms, transform 0.45s ease ${200 + i * 160}ms`;
            r.style.opacity = "1";
            r.style.transform = "none";
          });
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(scenes[16]);
  }

  // Demo 18: Live Budget Bars & Over-Budget Alert
  const budgetEl = document.querySelector<HTMLElement>('[class*="Demos-module__"][class*="__budget"]');
  const budgetScene = budgetEl?.closest<HTMLElement>('[class*="__sceneDemo"]') || budgetEl?.parentElement;
  if (budgetScene) {
    const bars = Array.from(budgetScene.querySelectorAll<HTMLElement>('[class*="__barTrack"] > *'));
    const alertEl = budgetScene.querySelector<HTMLElement>('[class*="__alert"]');
    const runBudget = () => {
      bars.forEach((b) => {
        b.style.transition = "none";
        b.style.transformOrigin = "left center";
        b.style.transform = "scaleX(0)";
      });
      if (alertEl) alertEl.style.opacity = "0";
      bars.forEach((b, i) => {
        addTimeout(() => {
          b.style.transition = "transform 0.85s cubic-bezier(0.22,1,0.36,1)";
          b.style.transform = "scaleX(1)";
        }, 250 + i * 260);
      });
      addTimeout(() => {
        if (alertEl) {
          alertEl.style.transition = "opacity 0.45s ease, transform 0.45s ease";
          alertEl.style.opacity = "1";
          alertEl.style.transform = "none";
        }
      }, 1700);
    };
    runBudget();
    addInterval(runBudget, 5200);
  }

  // Demo 19: Vendor Payment Status Progression (scenes[18])
  if (scenes[18]) {
    const statuses = Array.from(scenes[18].querySelectorAll<HTMLElement>('[class*="__status"]'));
    const labels = ["Enquired", "Booked", "Advance paid", "Paid in full"];
    const classes = ["Demos-module__SSQI-q__st0", "Demos-module__SSQI-q__st1", "Demos-module__SSQI-q__st2", "Demos-module__SSQI-q__st3"];
    let step = 0;
    addInterval(() => {
      step = (step + 1) % 4;
      statuses.forEach((st, i) => {
        const sIdx = (step + i) % 4;
        classes.forEach((c) => st.classList.remove(c));
        st.classList.add(classes[sIdx]);
        st.textContent = labels[sIdx];
      });
    }, 2000);
  }

  // Demo 20: Family Member Permissions (scenes[19])
  if (scenes[19]) {
    const toggles = Array.from(scenes[19].querySelectorAll<HTMLElement>('[class*="__toggle"]'));
    let ti = 0;
    addInterval(() => {
      if (toggles[ti]) toggles[ti].classList.toggle("Demos-module__SSQI-q__toggleOn");
      ti = (ti + 1) % Math.max(1, toggles.length);
    }, 1100);
  }

  // Demo 21: AI Wedding Assistant
  const askEl = document.querySelector<HTMLElement>('[class*="Demos-module__"][class*="__ask"]');
  if (askEl) {
    const q = askEl.querySelector<HTMLElement>('[class*="__askQ"]');
    const a = askEl.querySelector<HTMLElement>('[class*="__askA"]');
    const runAsk = () => {
      if (q) {
        q.style.transition = "none";
        q.style.opacity = "0";
        q.style.transform = "translateY(8px)";
      }
      if (a) {
        a.style.transition = "none";
        a.style.opacity = "0";
        a.style.transform = "translateY(8px)";
      }
      addTimeout(() => {
        if (q) {
          q.style.transition = "opacity 0.4s ease, transform 0.4s ease";
          q.style.opacity = "1";
          q.style.transform = "none";
        }
      }, 300);
      addTimeout(() => {
        if (a) {
          a.style.transition = "opacity 0.5s ease, transform 0.5s ease";
          a.style.opacity = "1";
          a.style.transform = "none";
        }
      }, 1500);
    };
    runAsk();
    addInterval(runAsk, 5000);
  }

  return () => {
    window.removeEventListener("scroll", updateChapterNav);
    timers.forEach((id) => clearTimeout(id));
    intervals.forEach((id) => clearInterval(id));
  };
}
