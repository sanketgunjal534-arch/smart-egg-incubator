/* ==========================================================================
   Smart Egg Incubator — Engineering Journal Interactive Script
   Team No. 12 | Sanjivani University | Academic Year 2026–2027
   ==========================================================================
   BEGINNER NOTE:
   You usually do NOT need to edit this file when replacing text or images.
   If you update the Arduino code inside index.html (#arduinoCodeBlock),
   the syntax highlighter and Copy Code button automatically adapt.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollSpy();
  initFlowDiagram();
  initComponentFilter();
  initTestingFilter();
  initGalleryFilter();
  initCodeViewer();
  initLightbox();
  initPlaceholderLinks();
});

/* --------------------------------------------------------------------------
   1. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  if (!navToggle || !primaryNav) return;

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   2. Active Section Highlighting in Sticky Nav (ScrollSpy)
   -------------------------------------------------------------------------- */
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll(".nav-list a[href^='#']"));
  const sectionMap = navLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      return el ? { link, el } : null;
    })
    .filter(Boolean);

  if (!sectionMap.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("is-active"));
          const match = sectionMap.find((item) => item.el === entry.target);
          if (match) match.link.classList.add("is-active");
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
  );

  sectionMap.forEach(({ el }) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3. Interactive Working Principle Flow Diagram
   -------------------------------------------------------------------------- */
function initFlowDiagram() {
  const nodes = Array.from(document.querySelectorAll(".flow-node[data-node]"));
  const resetBtn = document.getElementById("resetFlowBtn");
  const badgeEl = document.getElementById("flowDetailBadge");
  const titleEl = document.getElementById("flowDetailTitle");
  const descEl = document.getElementById("flowDetailDesc");
  const interfaceEl = document.getElementById("flowDetailInterface");
  const roleEl = document.getElementById("flowDetailRole");

  if (!nodes.length || !badgeEl || !titleEl || !descEl) return;

  // Engineering descriptions strictly aligned with reported system architecture
  const nodeData = {
    dht22: {
      badge: "INPUT · SENSOR (VERIFIED)",
      title: "DHT22 Temperature & Humidity Sensor",
      desc: "Samples chamber air temperature (°C) and relative humidity (%RH) every 2 seconds via DHT.h and sends digital readings to Arduino Nano pin D2.",
      iface: "Digital Pin D2 (DHT22)",
      role: "Primary chamber feedback sensor"
    },
    nano: {
      badge: "CONTROLLER (VERIFIED)",
      title: "Arduino Nano Microcontroller",
      desc: "Processes DHT22 readings every 2000 ms and applies verified hysteresis control: heater ON at ≤ 36.5 °C, previous state retained between 36.5 °C and 37.5 °C, and heater OFF at ≥ 37.5 °C.",
      iface: "D2 (DHT22), D9 (Relay), D10 (Buzzer), I2C (LCD)",
      role: "Central decision, LCD & serial controller"
    },
    relay: {
      badge: "SWITCHING INTERFACE (VERIFIED)",
      title: "1-Channel Relay Module",
      desc: "Driven from pin D9 using Active-LOW logic (RELAY_ON = LOW, RELAY_OFF = HIGH) to isolate and switch the AC heating bulb circuit.",
      iface: "Digital Pin D9 (Active-LOW) → isolated relay contacts",
      role: "Switches heating load ON / OFF"
    },
    bulbs: {
      badge: "ACTUATOR · HEAT",
      title: "Heating Bulb Load",
      desc: "Converts electrical energy into heat inside the incubator chamber whenever energized through the 1-channel relay module.",
      iface: "Switched AC supply via mounted bulb holders",
      role: "Primary thermal source"
    },
    lcd: {
      badge: "USER INTERFACE · I2C (VERIFIED)",
      title: "16×2 I2C LCD Display",
      desc: "Controlled via hd44780_I2Cexp (auto-detected I2C address). Shows 'INCUBATOR' on startup, 'Temp:<t>°C' and 'H:<h>% Heat:ON/OFF' during operation, or 'Sensor Error / Check DHT22' on fault.",
      iface: "I2C Bus (SDA/A4, SCL/A5, VCC, GND)",
      role: "Real-time operator readout"
    },
    fan: {
      badge: "AIRFLOW",
      title: "Circulation Fan",
      desc: "Moves air past the heating bulb and across the egg tray to reduce localized hot spots and maintain uniform chamber temperature.",
      iface: "DC supply (not switched by Arduino Nano code)",
      role: "Forced air circulation"
    },
    buzzer: {
      badge: "ALERT OUTPUT (VERIFIED)",
      title: "Audible Buzzer",
      desc: "Connected to pin D10. Generates a continuous 2000 Hz tone via tone(BUZZER_PIN, 2000) whenever temperature >= 37.5 °C, and stops via noTone() below 37.5 °C.",
      iface: "Digital Pin D10 (tone @ 2000 Hz)",
      role: "High-temperature audible alert"
    }
  };

  function selectNode(key) {
    const info = nodeData[key];
    if (!info) return;
    nodes.forEach((n) => n.classList.toggle("is-active", n.dataset.node === key));
    badgeEl.textContent = info.badge;
    titleEl.textContent = info.title;
    descEl.textContent = info.desc;
    interfaceEl.textContent = info.iface;
    roleEl.textContent = info.role;
  }

  nodes.forEach((btn) => {
    btn.addEventListener("click", () => selectNode(btn.dataset.node));
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => selectNode("dht22"));
  }
}

/* --------------------------------------------------------------------------
   4. Component Register Live Search Filter
   -------------------------------------------------------------------------- */
function initComponentFilter() {
  const input = document.getElementById("componentSearch");
  const table = document.getElementById("componentTable");
  const countEl = document.getElementById("componentCount");
  if (!input || !table || !countEl) return;

  const rows = Array.from(table.querySelectorAll("tbody tr"));

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    let visible = 0;

    rows.forEach((row) => {
      const match = row.textContent.toLowerCase().includes(query);
      row.classList.toggle("is-hidden", !match);
      if (match) visible += 1;
    });

    countEl.textContent =
      visible === rows.length
        ? `${rows.length} components listed`
        : `${visible} of ${rows.length} components matching "${input.value.trim()}"`;
  });
}

/* --------------------------------------------------------------------------
   5. Testing & Results Category Filter
   -------------------------------------------------------------------------- */
function initTestingFilter() {
  const buttons = Array.from(document.querySelectorAll("[data-test-filter]"));
  const cards = Array.from(document.querySelectorAll(".test-cat-card"));
  const rows = Array.from(document.querySelectorAll("#testLogTable tbody tr"));
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.testFilter;
      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));

      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });

      rows.forEach((row) => {
        const show = filter === "all" || row.dataset.category === filter;
        row.classList.toggle("is-hidden", !show);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Photo Gallery Category Filter
   -------------------------------------------------------------------------- */
function initGalleryFilter() {
  const buttons = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const cards = Array.from(document.querySelectorAll("#photoGalleryGrid .gallery-card"));
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter;
      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));

      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Arduino Code Syntax Highlighter & Copy Code Button
   -------------------------------------------------------------------------- */
function initCodeViewer() {
  const codeEl = document.getElementById("arduinoCodeBlock");
  const copyBtn = document.getElementById("copyCodeBtn");
  if (!codeEl) return;

  // Preserve raw source text before applying syntax highlight spans
  const rawCode = codeEl.textContent;
  codeEl.innerHTML = highlightArduinoCpp(rawCode);

  if (!copyBtn) return;
  copyBtn.addEventListener("click", async () => {
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(rawCode);
        copied = true;
      } catch (_) {
        copied = false;
      }
    }

    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = rawCode;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        copied = document.execCommand("copy");
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(ta);
    }

    if (copied) {
      const original = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      showToast("Arduino code copied to clipboard.");
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    } else {
      showToast("Could not copy automatically — please select and copy manually.");
    }
  });
}

function highlightArduinoCpp(source) {
  const escapeHtml = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

  // Tokenize line by line safely so comments/strings never collide with keywords
  return source
    .split("\n")
    .map((line) => {
      const commentIdx = line.indexOf("//");
      let codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
      const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

      let escapedCode = escapeHtml(codePart);

      // Strings
      escapedCode = escapedCode.replace(/"([^"\\]|\\.)*"/g, '<span class="tok-string">$&</span>');
      // Preprocessor directives
      escapedCode = escapedCode.replace(/^(\s*#\w+)/, '<span class="tok-preproc">$1</span>');
      // Keywords & Arduino lifecycle hooks
      escapedCode = escapedCode.replace(
        /\b(if|else|for|while|return|const|void|setup|loop|true|false|HIGH|LOW|INPUT|OUTPUT)\b/g,
        '<span class="tok-keyword">$1</span>'
      );
      // Common C/Arduino types
      escapedCode = escapedCode.replace(
        /\b(int|float|double|bool|boolean|char|long|unsigned|String|byte)\b/g,
        '<span class="tok-type">$1</span>'
      );
      // Numbers
      escapedCode = escapedCode.replace(/\b(\d+(\.\d+)?)\b/g, '<span class="tok-number">$1</span>');

      const escapedComment = commentPart
        ? `<span class="tok-comment">${escapeHtml(commentPart)}</span>`
        : "";

      return escapedCode + escapedComment;
    })
    .join("\n");
}

/* --------------------------------------------------------------------------
   8. Image Lightbox Modal (Mechanical, Journey, Electronics, Hero, Gallery)
   -------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById("lightboxModal");
  const backdrop = document.getElementById("lightboxBackdrop");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const imgEl = document.getElementById("lightboxImage");
  const captionEl = document.getElementById("lightboxCaption");

  const triggers = Array.from(document.querySelectorAll("img.lightbox-trigger"));
  if (!modal || !triggers.length) return;

  let currentIndex = 0;

  function openAt(index) {
    currentIndex = (index + triggers.length) % triggers.length;
    const target = triggers[currentIndex];
    imgEl.src = target.getAttribute("src");
    imgEl.alt = target.getAttribute("alt") || "Project image preview";
    captionEl.textContent = target.dataset.caption || target.alt || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  triggers.forEach((img, idx) => {
    img.setAttribute("tabindex", "0");
    img.addEventListener("click", () => openAt(idx));
    img.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openAt(idx);
      }
    });
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", closeModal);
  prevBtn.addEventListener("click", () => openAt(currentIndex - 1));
  nextBtn.addEventListener("click", () => openAt(currentIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openAt(currentIndex - 1);
    if (e.key === "ArrowRight") openAt(currentIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   9. Placeholder Resource Links Notification
   -------------------------------------------------------------------------- */
function initPlaceholderLinks() {
  document.querySelectorAll("[data-placeholder-link]").forEach((el) => {
    el.addEventListener("click", (e) => {
      const targetHint = el.dataset.placeholderLink;
      // Only intercept if href still points to the section anchor
      if (el.getAttribute("href").startsWith("#")) {
        e.preventDefault();
        showToast(`Placeholder resource: add your file/URL and update href to "${targetHint}" in index.html.`);
      }
    });
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toastNotice");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4000);
}
