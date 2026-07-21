/* =====================================================================
   RiseWithSkills — site logic
   Everything editable (copy, videos, packages, forms) lives in config.js.
   This file only contains behaviour and should not normally need edits.
   ===================================================================== */

(function () {
  "use strict";

  const funnelOrder = ["gate", "video-1", "video-2", "video-3", "form1"];
  const gateAnswers = {};

  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }

  function buildRail(container, currentIndex, labels) {
    container.innerHTML = "";
    labels.forEach((label, i) => {
      const node = document.createElement("div");
      node.className = "rail-node" + (i < currentIndex ? " done" : i === currentIndex ? " current" : "");
      node.textContent = i + 1;
      container.appendChild(node);
      if (i < labels.length - 1) {
        const line = document.createElement("div");
        line.className = "rail-line" + (i < currentIndex ? " done" : "");
        container.appendChild(line);
      }
    });
  }

  /* -----------------------------------------------------------------
     1. SCREENING GATE
  ------------------------------------------------------------------*/
  function initGate() {
    document.getElementById("gate-heading").textContent = CONFIG.screening.heading;
    document.getElementById("gate-subheading").textContent = CONFIG.screening.subheading;

    const wrap = document.getElementById("gate-questions");
    CONFIG.screening.questions.forEach((q) => {
      const row = document.createElement("div");
      row.className = "gate-q";
      row.innerHTML = `
        <div class="gate-q-text">${q.text}</div>
        <div class="gate-toggle" data-q="${q.id}">
          <button type="button" data-val="yes">Yes</button>
          <button type="button" data-val="no">No</button>
        </div>`;
      wrap.appendChild(row);
    });

    wrap.querySelectorAll(".gate-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => {
        const groupId = btn.parentElement.dataset.q;
        gateAnswers[groupId] = btn.dataset.val;
        btn.parentElement.querySelectorAll("button").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        checkGateComplete();
      });
    });

    document.getElementById("exit-heading").textContent = CONFIG.screening.exitHeading;
    document.getElementById("exit-body").textContent = CONFIG.screening.exitBody;

    document.getElementById("gate-continue").addEventListener("click", () => {
      const allYes = CONFIG.screening.questions.every((q) => gateAnswers[q.id] === "yes");
      if (allYes) {
        showScreen("screen-video-1");
      } else {
        showScreen("screen-exit");
      }
    });
  }

  function checkGateComplete() {
    const answeredAll = CONFIG.screening.questions.every((q) => gateAnswers[q.id]);
    document.getElementById("gate-continue").disabled = !answeredAll;
  }

  /* -----------------------------------------------------------------
     2. VIDEO STEPS
  ------------------------------------------------------------------*/
  function renderVideoScreens() {
    CONFIG.videos.forEach((v, i) => {
      const screen = document.getElementById("screen-video-" + (i + 1));
      const isLast = i === CONFIG.videos.length - 1;
      const nextScreenId = isLast ? "screen-form1" : "screen-video-" + (i + 2);

      screen.innerHTML = `
        <div class="screen-inner">
          <div class="rail" id="rail-video-${i}"></div>
          <div class="step-label eyebrow">Step ${v.step} of ${v.totalSteps}</div>
          <h2 style="text-align:center; margin-bottom:24px;">${v.title}</h2>
          <p class="video-hook">${v.hook}</p>
          <div class="video-frame">
            <iframe src="https://www.youtube.com/embed/${v.youtubeId}"
              title="${v.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen></iframe>
          </div>
          <ul class="takeaways">
            ${v.takeaways.map((t) => `<li>${t}</li>`).join("")}
          </ul>
          <button type="button" class="video-next" style="width:100%;">${v.nextLabel}</button>
        </div>`;

      buildRail(document.getElementById("rail-video-" + i), i + 1, ["Start", "1", "2", "3", "Save spot"]);

      screen.querySelector(".video-next").addEventListener("click", () => showScreen(nextScreenId));
    });
  }

  /* -----------------------------------------------------------------
     3. FORM 1 — early lead capture
  ------------------------------------------------------------------*/
  function initForm1() {
    document.getElementById("form1-heading").textContent = CONFIG.form1.heading;
    document.getElementById("form1-subheading").textContent = CONFIG.form1.subheading;
    buildRail(document.getElementById("form1-rail"), 4, ["Start", "1", "2", "3", "Save spot"]);

    const countryField = document.getElementById("f1-country-field");
    const countryError = document.getElementById("f1-country-error");
    countryError.textContent = CONFIG.form1.rejectMessage;

    document.getElementById("form1-el").addEventListener("submit", (e) => {
      e.preventDefault();
      const country = document.getElementById("f1-country").value;

      if (country !== CONFIG.form1.allowedCountry) {
        countryField.classList.add("has-error");
        countryError.classList.add("show");
        return;
      }
      countryField.classList.remove("has-error");
      countryError.classList.remove("show");

      submitToGoogleForm(CONFIG.form1.actionUrl, {
        [CONFIG.form1.fields.name]: document.getElementById("f1-name").value,
        [CONFIG.form1.fields.email]: document.getElementById("f1-email").value,
        [CONFIG.form1.fields.whatsapp]: document.getElementById("f1-whatsapp").value,
        [CONFIG.form1.fields.country]: country,
      });

      unlockMainSite();
    });
  }

  function unlockMainSite() {
    document.getElementById("funnel").style.display = "none";
    document.getElementById("site").classList.add("active");
    window.scrollTo({ top: 0 });
  }

  /* -----------------------------------------------------------------
     Generic Google Form submission via a hidden iframe.
     This works from a static site with no backend and no CORS issues,
     since the response is intentionally not read back.
  ------------------------------------------------------------------*/
  function submitToGoogleForm(actionUrl, fieldMap) {
    let iframe = document.getElementById("gform-target");
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.name = "gform-target";
      iframe.id = "gform-target";
      iframe.style.display = "none";
      document.body.appendChild(iframe);
    }
    const form = document.createElement("form");
    form.action = actionUrl;
    form.method = "POST";
    form.target = "gform-target";
    Object.entries(fieldMap).forEach(([name, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
    form.remove();
  }

  /* -----------------------------------------------------------------
     4. MAIN SITE SECTIONS
  ------------------------------------------------------------------*/
  function renderTestimonials() {
    const grid = document.getElementById("testimonial-grid");
    grid.innerHTML = CONFIG.testimonials.map((t) => `
      <div class="testimonial">
        <p>"${t.quote}"</p>
        <cite>${t.name} — ${t.location}</cite>
      </div>`).join("");
  }

  function renderFounder() {
    document.getElementById("founder-name-heading").textContent = CONFIG.founder.name + " — " + CONFIG.founder.role;
    document.getElementById("founder-bio").textContent = CONFIG.founder.bio;
    document.getElementById("founder-achievements").innerHTML =
      CONFIG.founder.achievements.map((a) => `<li>${a}</li>`).join("");
  }

  function renderPackages() {
    const grid = document.getElementById("package-grid");
    grid.innerHTML = CONFIG.packages.map((p, i) => `
      <div class="package-card">
        <div class="package-note">${p.note}</div>
        <h3>${p.name}</h3>
        <div class="package-price">${p.priceLabel}</div>
        <p>${p.tagline}</p>
        <button type="button" class="package-toggle" data-idx="${i}">View courses</button>
        <ul class="package-courses" id="package-courses-${i}">
          ${p.courses.map((c) => `<li>${c}</li>`).join("")}
        </ul>
        <button type="button" class="btn package-cta" data-scroll="section-form2">Choose ${p.name}</button>
      </div>`).join("");

    grid.querySelectorAll(".package-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const list = document.getElementById("package-courses-" + btn.dataset.idx);
        const open = list.classList.toggle("open");
        btn.textContent = open ? "Hide courses" : "View courses";
      });
    });

    grid.querySelectorAll(".package-cta").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.scroll).scrollIntoView({ behavior: "smooth" });
      });
    });

    // populate form 2 package dropdown
    const select = document.getElementById("f2-package");
    CONFIG.packages.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.name;
      opt.textContent = p.name;
      select.appendChild(opt);
    });
  }

  function renderFAQ() {
    const list = document.getElementById("faq-list");
    list.innerHTML = CONFIG.faq.map((f, i) => `
      <div class="faq-item">
        <button type="button" class="faq-q" data-idx="${i}">
          <span>${f.q}</span><span class="plus">+</span>
        </button>
        <div class="faq-a" id="faq-a-${i}">${f.a}</div>
      </div>`).join("");

    list.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById("faq-a-" + btn.dataset.idx).classList.toggle("open");
      });
    });

    const badgeHtml = CONFIG.badges.map((b) => `<span>${b}</span>`).join("");
    document.getElementById("faq-badge-strip").innerHTML = badgeHtml;
    document.getElementById("footer-badge-strip").innerHTML = badgeHtml;
  }

  function initForm2() {
    document.getElementById("form2-heading").textContent = CONFIG.form2.heading;
    document.getElementById("form2-subheading").textContent = CONFIG.form2.subheading;

    document.getElementById("form2-el").addEventListener("submit", (e) => {
      e.preventDefault();
      submitToGoogleForm(CONFIG.form2.actionUrl, {
        [CONFIG.form2.fields.name]: document.getElementById("f2-name").value,
        [CONFIG.form2.fields.gender]: document.getElementById("f2-gender").value,
        [CONFIG.form2.fields.package]: document.getElementById("f2-package").value,
        [CONFIG.form2.fields.country]: document.getElementById("f2-country").value,
        [CONFIG.form2.fields.state]: document.getElementById("f2-state").value,
        [CONFIG.form2.fields.city]: document.getElementById("f2-city").value,
        [CONFIG.form2.fields.profession]: document.getElementById("f2-profession").value,
      });
      document.getElementById("form2-el").style.display = "none";
      document.getElementById("form2-success").style.display = "block";
    });
  }

  function renderFooter() {
    document.getElementById("footer-brand").textContent = CONFIG.brand.name + " " + CONFIG.brand.signature;
    document.getElementById("footer-copyright").textContent = CONFIG.brand.footerLine;
  }

  /* -----------------------------------------------------------------
     5. STICKY FAQ CHATBOT — scoped strictly to legitimacy, packages,
     and language, answered by simple keyword matching against
     CONFIG.faq. No external AI/API calls — fully free, fully static.
  ------------------------------------------------------------------*/
  function initFaqBot() {
    const fab = document.getElementById("faq-fab");
    const panel = document.getElementById("faq-panel");
    const log = document.getElementById("faq-log");
    const input = document.getElementById("faq-input");

    function addMsg(text, who) {
      const div = document.createElement("div");
      div.className = "faq-msg " + who;
      div.textContent = text;
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
    }

    function answer(question) {
      const q = question.toLowerCase();
      const match = CONFIG.faq.find((f) => f.tags.some((tag) => q.includes(tag)));
      if (match) return match.a;
      return "I can only help with questions about legitimacy, packages, or language of instruction. " +
             "Try asking something like \"Is this legit?\" or \"What's included in the packages?\"";
    }

    fab.addEventListener("click", () => {
      panel.classList.toggle("open");
      if (panel.classList.contains("open") && log.children.length === 0) {
        addMsg("Hi! Ask me about legitimacy, packages, or language of instruction.", "bot");
      }
    });
    document.getElementById("faq-panel-close").addEventListener("click", () => panel.classList.remove("open"));

    function send() {
      const val = input.value.trim();
      if (!val) return;
      addMsg(val, "user");
      input.value = "";
      setTimeout(() => addMsg(answer(val), "bot"), 200);
    }
    document.getElementById("faq-send").addEventListener("click", send);
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") send(); });
  }

  /* -----------------------------------------------------------------
     INIT
  ------------------------------------------------------------------*/
  document.addEventListener("DOMContentLoaded", () => {
    initGate();
    renderVideoScreens();
    initForm1();
    renderTestimonials();
    renderFounder();
    renderPackages();
    renderFAQ();
    initForm2();
    renderFooter();
    initFaqBot();
  });
})();
