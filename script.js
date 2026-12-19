"use strict";

document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector("[data-header]");
const progressBar = document.querySelector("[data-scroll-progress]");
const goTop = document.querySelector("[data-go-top]");

let scrollFrame = 0;
const updateScrollUi = () => {
  const top = window.scrollY;
  const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, top / total));
  header?.classList.toggle("is-scrolled", top > 18);
  goTop?.classList.toggle("is-visible", top > 680);
  if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
  scrollFrame = 0;
};

window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollUi);
}, { passive: true });
updateScrollUi();

goTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
});

const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileMenu = document.querySelector("[data-mobile-menu]");

const setMenu = (open) => {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  mobileMenu.hidden = !open;
  document.body.classList.toggle("menu-open", open);
  if (open) mobileMenu.querySelector("a")?.focus();
};

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1100) setMenu(false);
});

/* ============================================
   Particle System — Background Canvas Animation
   ============================================ */
const canvas = document.querySelector(".hero-canvas");
if (canvas && !reducedMotion.matches) {
  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationId = null;
  let mouseX = 0, mouseY = 0;

  const resizeCanvas = () => {
    const hero = canvas.parentElement;
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  };

  const createParticles = () => {
    particles = [];
    const count = Math.min(80, Math.floor(canvas.width * canvas.height / 15000));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1
      });
    }
  };

  const updateParticles = () => {
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });
  };

  const drawParticles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(59, 130, 246, ${p.opacity})`;
      ctx.fill();
    });

    // Draw connections between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${0.08 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  };

  const animate = () => {
    updateParticles();
    drawParticles();
    animationId = requestAnimationFrame(animate);
  };

  resizeCanvas();
  createParticles();
  animate();

  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });

  // Mouse interaction — particles subtly follow cursor
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = (e.clientX - rect.left) / rect.width;
    mouseY = (e.clientY - rect.top) / rect.height;
    particles.forEach((p, i) => {
      const dx = mouseX - p.x / canvas.width;
      const dy = mouseY - p.y / canvas.height;
      p.vx += dx * 0.0002;
      p.vy += dy * 0.0002;
      // Damping
      p.vx *= 0.98;
      p.vy *= 0.98;
    });
  });
}

const roleWord = document.querySelector("[data-role-word]");
const roleToggle = document.querySelector("[data-role-toggle]");
if (roleWord) {
  if (reducedMotion.matches) {
    roleWord.textContent = "Developer";
    roleToggle?.setAttribute("hidden", "");
  } else {
    const roles = ["Developer", "Video Editor"];
    let roleIndex = 0;
    let roleTimer = 0;
    const rotateRole = () => {
      roleWord.classList.add("is-changing");
      window.setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleWord.textContent = roles[roleIndex];
        roleWord.classList.toggle("tone-1", roleIndex === 1);
        window.requestAnimationFrame(() => roleWord.classList.remove("is-changing"));
      }, 250);
    };
    const stopRoles = () => {
      if (!roleTimer) return;
      window.clearInterval(roleTimer);
      roleTimer = 0;
    };
    const startRoles = () => {
      if (!roleTimer) roleTimer = window.setInterval(rotateRole, 2700);
    };
    startRoles();
    roleToggle?.addEventListener("click", () => {
      const paused = roleToggle.getAttribute("aria-pressed") !== "true";
      roleToggle.setAttribute("aria-pressed", String(paused));
      roleToggle.setAttribute("aria-label", paused ? "Resume rotating roles" : "Pause rotating roles");
      const controlLabel = roleToggle.querySelector("[data-role-control-label]");
      if (controlLabel) controlLabel.textContent = paused ? "Resume roles" : "Pause roles";
      if (paused) stopRoles(); else startRoles();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopRoles();
      else if (roleToggle?.getAttribute("aria-pressed") !== "true") startRoles();
    });
  }
}

const revealItems = [...document.querySelectorAll(".reveal")];
if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -7%" });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const filmRail = document.querySelector("[data-film-rail]");
const scrollFilms = (direction) => {
  if (!filmRail) return;
  const amount = Math.max(280, filmRail.clientWidth * 0.78) * direction;
  filmRail.scrollBy({ left: amount, behavior: reducedMotion.matches ? "auto" : "smooth" });
};
document.querySelector("[data-film-prev]")?.addEventListener("click", () => scrollFilms(-1));
document.querySelector("[data-film-next]")?.addEventListener("click", () => scrollFilms(1));

const filmCards = [...document.querySelectorAll("[data-film]")];
const videoModal = document.querySelector("[data-video-modal]");
const videoFrame = videoModal?.querySelector("[data-video-frame]");
const videoTitle = videoModal?.querySelector("[data-video-title]");
let filmIndex = 0;
let modalTrigger = null;

const safeDrivePreview = (value) => {
  try {
    const url = new URL(value);
    const validPath = /^\/file\/d\/[A-Za-z0-9_-]+\/preview\/?$/.test(url.pathname);
    if (url.protocol === "https:" && url.hostname === "drive.google.com" && validPath) return url.href;
  } catch {
    return "";
  }
  return "";
};

const openFilm = (index) => {
  if (!videoModal || !videoFrame || !filmCards.length) return;
  filmIndex = (index + filmCards.length) % filmCards.length;
  const card = filmCards[filmIndex];
  const source = safeDrivePreview(card.dataset.video || "");
  if (!source) return;
  modalTrigger = document.activeElement;
  if (videoTitle) videoTitle.textContent = card.dataset.title || "Film";
  videoFrame.src = source;
  if (!videoModal.open) {
    videoModal.showModal();
    videoModal.querySelector("[data-video-close]")?.focus();
  }
};

const closeFilm = () => {
  if (!videoModal) return;
  videoModal.close();
  videoFrame?.removeAttribute("src");
  if (modalTrigger instanceof HTMLElement) modalTrigger.focus();
};

filmCards.forEach((card, index) => card.addEventListener("click", () => openFilm(index)));
videoModal?.querySelector("[data-video-close]")?.addEventListener("click", closeFilm);
videoModal?.querySelector("[data-video-prev]")?.addEventListener("click", () => openFilm(filmIndex - 1));
videoModal?.querySelector("[data-video-next]")?.addEventListener("click", () => openFilm(filmIndex + 1));
videoModal?.addEventListener("click", (event) => {
  if (event.target === videoModal) closeFilm();
});
videoModal?.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeFilm();
});

const bookingForm = document.querySelector("[data-booking-form]");
const bookingDate = document.querySelector("#book-date");
if (bookingDate instanceof HTMLInputElement) {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  bookingDate.min = localDate;
}

const bookingDetails = document.querySelector("#book-details");
const charCount = document.querySelector("[data-char-count]");
const updateCount = () => {
  if (charCount && bookingDetails instanceof HTMLTextAreaElement) charCount.textContent = `${bookingDetails.value.length} / 500`;
};
bookingDetails?.addEventListener("input", updateCount);
updateCount();

const fieldMessage = (field) => {
  const label = bookingForm?.querySelector(`label[for="${field.id}"]`)?.textContent?.trim() || "This field";
  if (field.validity.valueMissing) return `${label} is required.`;
  if (field.validity.tooShort) return `${label} needs a little more detail.`;
  if (field.validity.tooLong) return `${label} is too long.`;
  if (field.validity.rangeUnderflow) return `${label} must be at least ${field.min}.`;
  if (field.validity.rangeOverflow) return `${label} is above the allowed limit.`;
  if (field.validity.typeMismatch || field.validity.badInput) return `Enter a valid ${label.toLowerCase()}.`;
  return "";
};

const validateField = (field) => {
  const error = bookingForm?.querySelector(`[data-error-for="${field.id}"]`);
  const message = field.validity.valid ? "" : fieldMessage(field);
  field.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
  return !message;
};

if (bookingForm instanceof HTMLFormElement) {
  const requiredFields = [...bookingForm.querySelectorAll("[required]")];
  requiredFields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("change", () => validateField(field));
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalidFields = requiredFields.filter((field) => !validateField(field));
    const summary = bookingForm.querySelector("[data-error-summary]");
    const summaryList = summary?.querySelector("ul");

    if (invalidFields.length) {
      summaryList?.replaceChildren();
      invalidFields.forEach((field) => {
        const message = fieldMessage(field);
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${field.id}`;
        link.textContent = message;
        item.append(link);
        summaryList?.append(item);
      });
      if (summary) {
        summary.hidden = false;
        summary.focus();
      }
      return;
    }

    if (summary) summary.hidden = true;
    const data = new FormData(bookingForm);
    const dateValue = String(data.get("date") || "");
    const formattedDate = dateValue
      ? new Date(`${dateValue}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
      : "Not selected";
    const lines = [
      "Hello Ajay, I would like to book a project call.",
      "",
      `Name: ${String(data.get("name") || "").trim()}`,
      `Service: ${String(data.get("service") || "")}`,
      `Preferred date: ${formattedDate}`,
      `Preferred time: ${String(data.get("time") || "")} IST`,
      `Estimated budget: ${String(data.get("currency") || "INR")} ${String(data.get("budget") || "")}`,
      "",
      "Project details:",
      String(data.get("details") || "").trim(),
      "",
      "Please confirm whether this time is available."
    ];
    const bookingUrl = `https://wa.me/919929562585?text=${encodeURIComponent(lines.join("\n"))}`;
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitButton?.firstChild?.nodeValue || "Prepare WhatsApp booking ";
    if (submitButton instanceof HTMLButtonElement) {
      submitButton.disabled = true;
      submitButton.setAttribute("aria-busy", "true");
      if (submitButton.firstChild) submitButton.firstChild.nodeValue = "Opening WhatsApp… ";
    }
    window.location.assign(bookingUrl);
    window.setTimeout(() => {
      if (submitButton instanceof HTMLButtonElement) {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        if (submitButton.firstChild) submitButton.firstChild.nodeValue = originalText;
      }
    }, 900);
  });
}

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const archiveCards = [...document.querySelectorAll(".project-card[data-category]")];
const projectCount = document.querySelector("[data-project-count]");
const projectSearch = document.querySelector("[data-project-search]");
const projectClear = document.querySelector("[data-clear-project-search]");
const projectEmpty = document.querySelector("[data-project-empty]");
let activeProjectFilter = "all";
const applyFilter=(filter=activeProjectFilter)=>{
 activeProjectFilter=filter;
 const words=(projectSearch?.value||"").trim().toLowerCase().split(/\s+/).filter(Boolean);
 let count=0;
 archiveCards.forEach(card=>{const categories=(card.dataset.category||"").split(" ");const text=(card.textContent+" "+card.dataset.category).toLowerCase();const show=(filter==="all"||categories.includes(filter))&&words.every(word=>text.includes(word));card.hidden=!show;if(show)count++;});
 filterButtons.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.filter===filter)));
 if(projectCount)projectCount.textContent=count+" of "+archiveCards.length+" projects shown";
 if(projectEmpty)projectEmpty.hidden=count!==0;
 if(projectClear)projectClear.hidden=!projectSearch?.value;
};
filterButtons.forEach(button => button.addEventListener("click", () => applyFilter(button.dataset.filter || "all")));
projectSearch?.addEventListener("input", () => applyFilter());
projectClear?.addEventListener("click", () => { if (projectSearch) { projectSearch.value = ""; applyFilter(); projectSearch.focus(); } });
document.querySelector("[data-reset-projects]")?.addEventListener("click", () => { if (projectSearch) projectSearch.value = ""; applyFilter("all"); projectSearch?.focus(); });
if (archiveCards.length) applyFilter("all");

// Keep portfolio counters accurate without implying the showcased edits are the total body of work.
const heroStats = [...document.querySelectorAll(".hero-stats > div")];
if (heroStats[0]) {
  const value = heroStats[0].querySelector("strong");
  if (value) value.textContent = "28";
}
if (heroStats[2]) {
  const label = heroStats[2].querySelector("span");
  if (label) label.textContent = "Featured edits";
}
if (heroStats[3]) {
  const value = heroStats[3].querySelector("strong");
  const label = heroStats[3].querySelector("span");
  if (value) value.textContent = "03";
  if (label) label.textContent = "Client websites";
}

const viewMoreDemoCount = document.querySelector(".view-more .button span");
if (viewMoreDemoCount) viewMoreDemoCount.textContent = `${archiveCards.length || 28} projects`;

const filmsIntro = document.querySelector("#films .section-head p:last-child");
if (filmsIntro) filmsIntro.textContent = "Nine selected cinematic edits from a much larger body of video work. Select any film to watch.";

// Correct and polish the third showcased film: it is a Haldi edit, not a pregnancy announcement.
const thirdFilmCard = filmCards[2];
if (thirdFilmCard) {
  thirdFilmCard.dataset.title = "Haldi Glow";
  thirdFilmCard.setAttribute("aria-label", "Play Haldi Glow wedding highlight");
  const cover = thirdFilmCard.querySelector(".film-cover");
  if (cover) cover.alt = "Haldi Glow wedding highlight film cover";
  const category = thirdFilmCard.querySelector("small");
  if (category) category.textContent = "Wedding highlight";
  const title = thirdFilmCard.querySelector("strong");
  if (title) title.textContent = "Haldi Glow";
  const subtitle = thirdFilmCard.querySelector("b");
  if (subtitle) subtitle.textContent = "Golden rituals, timeless memories";
}

/* ==========================================================================
   Cookie Consent Banner Logic
   ========================================================================== */
const cookieBanner = document.querySelector("[data-cookie-banner]");
const cookieAccept = document.querySelector("[data-cookie-accept]");
const cookieDecline = document.querySelector("[data-cookie-decline]");

if (cookieBanner) {
  const consent = localStorage.getItem("ajay_cookie_consent");
  if (!consent) {
    window.setTimeout(() => {
      cookieBanner.hidden = false;
    }, 1200);
  }

  cookieAccept?.addEventListener("click", () => {
    localStorage.setItem("ajay_cookie_consent", "accepted");
    cookieBanner.hidden = true;
  });

  cookieDecline?.addEventListener("click", () => {
    localStorage.setItem("ajay_cookie_consent", "declined");
    cookieBanner.hidden = true;
  });
}

