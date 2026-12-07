
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");
const servicesDropdown = document.querySelector(".nav-services");
const servicesToggle = document.querySelector(".services-toggle");
const form = document.querySelector(".contact-enquiry-form");
const careerForm = document.querySelector(".career-enquiry-form");
const header = document.querySelector(".site-header");
const progress = document.querySelector(".progress");
const sections = document.querySelectorAll(".section-animate");

const closeServicesMenu = (restoreFocus = false) => {
  servicesDropdown?.classList.remove("is-open");
  servicesToggle?.setAttribute("aria-expanded", "false");
  if (restoreFocus) servicesToggle?.focus();
};

/* ---------- mobile navigation ---------- */
toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeServicesMenu();
    nav.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open navigation");
  }
});

servicesToggle?.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = servicesDropdown.classList.toggle("is-open");
  servicesToggle.setAttribute("aria-expanded", String(isOpen));
});

/* ---------- services mega menu on hover (desktop/mouse only) ---------- */
let closeServicesTimer = null;
const canHoverServices = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
if (canHoverServices && servicesDropdown) {
  servicesDropdown.addEventListener("mouseenter", () => {
    clearTimeout(closeServicesTimer);
    servicesDropdown.classList.add("is-open");
    servicesToggle?.setAttribute("aria-expanded", "true");
  });
  servicesDropdown.addEventListener("mouseleave", () => {
    closeServicesTimer = setTimeout(() => closeServicesMenu(), 150);
  });
}

document.addEventListener("click", (event) => {
  if (servicesDropdown && !servicesDropdown.contains(event.target)) closeServicesMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (servicesDropdown?.classList.contains("is-open")) closeServicesMenu(true);
    if (nav?.classList.contains("is-open")) {
      nav.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      toggle?.focus();
    }
  }
});

/* ---------- form ---------- */
// Enquiries are delivered by Web3Forms (https://web3forms.com) — no server needed.
// Each access key delivers to the inbox it was created for. To add another
// recipient, create a key for that inbox at https://web3forms.com and add an
// entry below; the form posts to every entry in parallel. Keys are public by design.
const ENQUIRY_RECIPIENTS = [
  { inbox: "akhil.kedia@jobmanglobal.com", accessKey: "32424534-2b21-4e8d-a97f-bbdfe8f42d44" }
];
const ENQUIRY_ENDPOINT = "https://api.web3forms.com/submit";
const ENQUIRY_FALLBACK = ENQUIRY_RECIPIENTS.map((r) => r.inbox).join(",");

const sendToRecipient = async (recipient, payload) => {
  if (!recipient.accessKey || recipient.accessKey.startsWith("PASTE_")) throw new Error(`No Web3Forms key for ${recipient.inbox}`);
  const response = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: recipient.accessKey, ...payload })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || result.success !== true) throw new Error(result.message || `Send failed for ${recipient.inbox}`);
  return recipient.inbox;
};

form?.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (form.dataset.sending === "true") return;
  const data = new FormData(form);
  if (data.get("_honey")) return; // bot filled the hidden trap field

  const fields = {
    "Full name": data.get("fullName") || "",
    "Company": data.get("company") || "",
    "Phone": data.get("phone") || "",
    "Work email": data.get("email") || "",
    "Enquiring from": data.get("region") || "",
    "What they need": data.get("interest") || "",
    "Context": data.get("message") || ""
  };
  const subject = `Jobman Global enquiry — ${fields["What they need"] || "General"} — ${fields["Full name"]}`;

  const button = form.querySelector('button[type="submit"]');
  const label = button?.querySelector("span");
  const status = form.querySelector(".contact-form-status");
  const original = label?.innerHTML;
  const setStatus = (text, state) => {
    if (!status) return;
    status.textContent = text;
    status.dataset.state = state || "";
  };

  form.dataset.sending = "true";
  button?.setAttribute("disabled", "");
  if (label) label.textContent = "Sending…";
  setStatus("", "");

  const payload = {
    ...fields,
    subject,
    from_name: "Jobman Global website",
    replyto: fields["Work email"]
  };

  try {
    const results = await Promise.allSettled(ENQUIRY_RECIPIENTS.map((r) => sendToRecipient(r, payload)));
    results.forEach((r) => { if (r.status === "rejected") console.warn("[enquiry]", r.reason?.message || r.reason); });
    // The enquiry counts as delivered if at least one inbox received it.
    if (!results.some((r) => r.status === "fulfilled")) throw new Error("No inbox received the enquiry");
    form.reset();
    setStatus("Thank you — your enquiry has been sent. Our team will get back to you shortly.", "success");
  } catch (error) {
    const body = Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join("\n");
    const mailto = `mailto:${ENQUIRY_FALLBACK}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("", "error");
    if (status) {
      status.append("We couldn’t send your enquiry just now. Please try again, or ");
      const link = document.createElement("a");
      link.href = mailto;
      link.textContent = "send it by email";
      status.append(link, ".");
    }
  } finally {
    form.dataset.sending = "false";
    button?.removeAttribute("disabled");
    if (label && original) label.innerHTML = original;
  }
});

careerForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(careerForm);
  const subject = `Career profile — ${data.get("fullName") || "Candidate"}`;
  const body = [
    `Full Name: ${data.get("fullName") || ""}`,
    `Email: ${data.get("email") || ""}`,
    `Current and Expected Salary: ${data.get("salary") || ""}`,
    `Notice Period: ${data.get("noticePeriod") || ""}`,
    `Preferred Location: ${data.get("preferredLocation") || ""}`,
    `Other Remarks: ${data.get("remarks") || ""}`,
    "",
    "Please attach your resume before sending this email."
  ].join("\n");
  const label = careerForm.querySelector("button span");
  if (label) label.textContent = "Opening email app…";
  window.location.href = `mailto:careers@jobmanglobal.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.setTimeout(() => {
    if (label) label.innerHTML = 'Email your profile <b class="arw">→</b>';
  }, 1200);
});

/* ---------- headline word split ---------- */
if (!reduce) {
  document.querySelectorAll("[data-split]").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach((word, i) => {
      const outer = document.createElement("span");
      outer.className = "w";
      outer.style.setProperty("--wi", i);
      const inner = document.createElement("i");
      inner.textContent = word;
      outer.appendChild(inner);
      el.appendChild(outer);
      el.appendChild(document.createTextNode(" "));
    });
  });
}

/* ---------- staggered reveals ---------- */
const REVEAL = [
  ".section-heading > *",
  ".hero-copy", ".hero-actions", ".ecosystem-orbit",
  ".pain-stack span", ".jobman-way",
  ".service-grid article", ".market-entry-card", ".market-entry-checks li", ".market-entry-actions", ".staffing-stats", ".staffing-card", ".eor-diagram", ".eor-step", ".staffing-table-shell", ".staffing-fit-panel", ".finance-card", ".finance-value-grid article", ".workplace-card", ".workplace-value-grid article", ".gcc-narrative", ".gcc-card", ".gcc-comparison", ".gcc-phase", ".gcc-hub", ".gcc-partnership-layout ul", ".gcc-engagement", ".accordion-grid details",
  ".activity-matrix", ".ecosystem-map",
  ".engagement-grid article", ".company-grid article",
  ".why-grid span", ".timeline li",
  ".gcc-visual", ".promise-stack", ".gcc p",
  ".question-grid span", ".faq details",
  ".contact-detail", ".career-panel", ".map-frame", ".contact-lines", ".contact-socials", ".contact-enquiry-form", ".contact-enquiry-info"
].join(",");

if (!reduce) {
  sections.forEach((section) => {
    section.querySelectorAll(REVEAL).forEach((el, i) => {
      el.classList.add("r");
      el.style.setProperty("--i", i % 8);
    });
  });
}

const activate = (section) => {
  section.classList.add("in-view");
  section.querySelectorAll(".r").forEach((el) => el.classList.add("is-in"));
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });

  sections.forEach((section) => observer.observe(section));
} else {
  sections.forEach(activate);
}

/* ---------- metric counters ---------- */
const metricStrip = document.querySelector(".metric-strip");

if (metricStrip) {
  metricStrip.querySelectorAll("span").forEach((span, i) => span.style.setProperty("--i", i));

  const runCounters = () => {
    metricStrip.classList.add("is-lit");
    if (reduce) return;
    metricStrip.querySelectorAll("strong").forEach((el, i) => {
      const raw = el.textContent.trim();
      const target = parseInt(raw, 10);
      const suffix = raw.replace(/^\d+/, "");
      if (Number.isNaN(target)) return;
      if (target === 0) return;
      const start = performance.now();
      const dur = 1100 + i * 120;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = "0" + suffix;
      requestAnimationFrame(tick);
    });
  };

  if ("IntersectionObserver" in window) {
    const mo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { runCounters(); mo.disconnect(); }
      });
    }, { threshold: 0.4 });
    mo.observe(metricStrip);
  } else {
    runCounters();
  }
}

/* ---------- cursor spotlight ---------- */
if (!reduce && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".spot").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });

  /* magnetic buttons */
  document.querySelectorAll(".button").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
      el.style.transform = `translate(${x * 9}px, ${y * 6}px)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

/* ---------- header, progress, hero parallax ---------- */
const orbit = document.querySelector(".ecosystem-orbit");
let ticking = false;

const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle("is-stuck", y > 24);

  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  }

  if (orbit && !reduce && y < window.innerHeight * 1.4) {
    orbit.style.setProperty("--py", `${y * -0.07}px`);
  }

  ticking = false;
};

window.addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

/* ---------- current section in nav ---------- */
const navLinks = [...document.querySelectorAll(".main-nav a")];
const targets = navLinks
  .map((link) => link.getAttribute("href"))
  .filter((href) => href?.startsWith("#"))
  .map((href) => document.querySelector(href))
  .filter(Boolean);

if ("IntersectionObserver" in window && targets.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  targets.forEach((target) => spy.observe(target));
}

/* ---------- accordions: one open per group ---------- */
document.querySelectorAll(".accordion-grid, .faq-list").forEach((group) => {
  const items = [...group.querySelectorAll("details")];
  items.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      items.forEach((other) => { if (other !== item) other.open = false; });
    });
  });
});
