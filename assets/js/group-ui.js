(function () {
  "use strict";

  const DROPDOWNS = {
    "Αντιπροσωπείες": [
      {
        title: "Peugeot",
        desc: "Επίσημη αντιπροσωπεία Peugeot",
        href: "https://loumitis.peugeot-hellas.gr/",
        external: true,
      },
      {
        title: "Isuzu",
        desc: "Επίσημη αντιπροσωπεία Isuzu",
        href: "https://isuzu.gr/el/#Comparison",
        external: true,
      },
      {
        title: "Eurorepar",
        desc: "Eurorepar Car Service",
        href: "https://www.eurorepar.gr/",
        external: true,
      },
    ],
    "Ανταλλακτικά": [
      {
        title: "Γνήσια",
        desc: "Γνήσια ανταλλακτικά",
        href: "/parts/genuine",
        external: false,
      },
      {
        title: "Aftermarket",
        desc: "Ποιοτικά aftermarket ανταλλακτικά",
        href: "/parts/aftermarket",
        external: false,
      },
      {
        title: "Eurorepar",
        desc: "Ανταλλακτικά Eurorepar",
        href: "/parts/eurorepar",
        external: false,
      },
    ],
  };

  const SERVICES_DATA = {
    "Συνεργείο & Φανοποιείο": {
      title: "Συνεργείο, Φανοποιείο & Βαφείο",
      description:
        "Συνεργείο όλων των μαρκών, εξουσιοδοτημένο Peugeot & Isuzu, Opel/Citroën και στόλοι leasing Avis, Ayvens, Arval & Hertz.",
      detailedDescription:
        "Στη ΛΟΥΜΙΤΗΣ στον Πύργο (Νομός Ηλείας) λειτουργεί επίσημο εξουσιοδοτημένο συνεργείο Peugeot & Isuzu, εξειδικευμένο συνεργείο Opel & Citroën και το αποκλειστικό κέντρο Eurorepar Car Service Ηλείας για το service αυτοκινήτων όλων των μαρκών. Εξυπηρετούμε επίσημα τους εταιρικούς στόλους leasing Avis, Ayvens (LeasePlan), Arval και Hertz (όλες τις μάρκες τους), ενώ το πρότυπο φανοποιείο και βαφείο μας διαθέτει σύγχρονο φούρνο βαφής για πλήρη αποκατάσταση τρακαρίσματος.",
      features: [
        "Εξουσιοδοτημένο συνεργείο Peugeot & Isuzu Νομού Ηλείας",
        "Αποκλειστικό Eurorepar Car Service — όλες οι μάρκες αυτοκινήτων",
        "Εξειδίκευση Opel & Citroën (Όμιλος Stellantis)",
        "Επίσημη εξυπηρέτηση στόλων leasing Avis, Ayvens, Arval & Hertz",
        "Πρότυπο Φανοποιείο & Βαφείο με σύγχρονο φούρνο βαφής",
        "Ηλεκτρολογική διάγνωση & διεκπεραίωση ασφαλιστικών ζημιών",
      ],
      image: "/istoselida/1000013251.png",
      pageUrl: "/service",
    },
    "Ανταλλακτικά Γνήσια": {
      title: "Ανταλλακτικά Γνήσια",
      description:
        "Γνήσια ανταλλακτικά απευθείας από τους κατασκευαστές με επίσημη εγγύηση.",
      detailedDescription:
        "Ως επίσημη και μοναδική αντιπροσωπεία Peugeot, Isuzu και Eurorepar για τον Νομό Ηλείας, διαθέτουμε γνήσια OEM ανταλλακτικά απευθείας από τους κατασκευαστές (καθώς και κάλυψη Stellantis Opel & Citroën). Εγγυόμαστε άψογη εφαρμογή, μέγιστη αντοχή και διατήρηση της εργοστασιακής εγγύησης του αυτοκινήτου σας.",
      features: [
        "Γνήσια OEM ανταλλακτικά Peugeot & Isuzu",
        "Κάλυψη ομίλου Stellantis (Peugeot, Opel, Citroën) & Eurorepar",
        "Επίσημη εργοστασιακή εγγύηση",
        "Τοποθέτηση από πιστοποιημένους τεχνικούς",
        "Διατήρηση εργοστασιακής εγγύησης οχήματος",
        "Άμεση κάλυψη στόλων leasing Avis, Ayvens, Arval & Hertz",
      ],
      image: "/istoselida/1000013244.jpg",
      pageUrl: "/parts/genuine",
    },
    "Ανταλλακτικά Aftermarket": {
      title: "Ανταλλακτικά Aftermarket",
      description:
        "Ποιοτικά aftermarket ανταλλακτικά από κορυφαίους κατασκευαστές για όλες τις μάρκες.",
      detailedDescription:
        "Για όσους αναζητούν αξιόπιστες και οικονομικές λύσεις στον Νομό Ηλείας, προσφέρουμε πιστοποιημένα aftermarket και Eurorepar ανταλλακτικά από κορυφαίους κατασκευαστές για όλες τις μάρκες αυτοκινήτων. Μεγάλη διαθεσιμότητα στον Πύργο και άμεση τοποθέτηση.",
      features: [
        "Πιστοποιημένα προϊόντα OEM προδιαγραφών",
        "Ανταλλακτικά Eurorepar με 2 χρόνια εγγύηση",
        "Για όλες τις μάρκες αυτοκινήτων",
        "Μεγάλη ετοιμοπαράδοτη διαθεσιμότητα στον Πύργο",
        "Άμεση εξυπηρέτηση ιδιωτών, συνεργείων & στόλων",
        "Κορυφαία σχέση ποιότητας - τιμής",
      ],
      image: "/istoselida/1000013244.jpg",
      pageUrl: "/parts/aftermarket",
    },
    "Ελαστικά": {
      title: "Ελαστικά — LOUMITIS TYRES",
      description:
        "LOUMITIS TYRES: Επώνυμα ελαστικά Ι.Χ., SUV, επαγγελματικών & στόλων leasing με δωρεάν ζυγοστάθμιση & ευθυγράμμιση.",
      detailedDescription:
        "Στο τμήμα ελαστικών LOUMITIS TYRES στον Πύργο Ηλείας θα βρείτε κορυφαίες μάρκες ελαστικών αυτοκινήτου σε εξαιρετικές τιμές για όλο τον Νομό Ηλείας. Διαθέτουμε θερινά, χειμερινά και all-season ελαστικά για Ι.Χ., SUV, 4x4, επαγγελματικά και αγροτικά οχήματα, καθώς και επίσημη εξυπηρέτηση αλλαγής ελαστικών για στόλους leasing (Avis, Ayvens, Arval, Hertz).",
      features: [
        "Michelin, Kleber, Continental, Bridgestone, Goodyear",
        "Hankook, Nexen, Petlas, Orium, Ceat, Eurorepar",
        "Δωρεάν Ζυγοστάθμιση & Δωρεάν Ευθυγράμμιση",
        "Δωρεάν έλεγχος φρένων και ανάρτησης",
        "Εξυπηρέτηση ελαστικών στόλων Avis, Ayvens, Arval & Hertz",
        "Ελαστικά Ι.Χ., SUV, 4x4, Vans & Αγροτικών",
      ],
      image: "/istoselida/1000013248.png",
      pageUrl: "/tires",
    },
    "Ασφάλειες": {
      title: "Ασφάλειες Αυτοκινήτου",
      description:
        "Ασφαλιστικά προγράμματα αυτοκινήτου σε συνεργασία με αναγνωρισμένες εταιρείες.",
      detailedDescription:
        "Στη ΛΟΥΜΙΤΗΣ στον Πύργο Ηλείας φροντίζουμε ολοκληρωμένα το αυτοκίνητό σας: προσφέρουμε ασφαλιστικά προγράμματα (βασική, πυρός/κλοπής, μικτή ασφάλεια, οδική βοήθεια) σε συνεργασία με κορυφαίες ασφαλιστικές εταιρείες, καθώς και άμεση αποκατάσταση ζημιών στο φανοποιείο-βαφείο μας.",
      features: [
        "Μικτή, Βασική & Πυρός/Κλοπής ασφάλεια αυτοκινήτου",
        "Οδική βοήθεια & Θραύση κρυστάλλων",
        "Συνεργασία με κορυφαίες ασφαλιστικές εταιρείες",
        "Άμεση διεκπεραίωση ζημιών με το Φανοποιείο - Βαφείο μας",
        "Ανταγωνιστικά ασφάλιστρα για Ι.Χ. & επαγγελματικά",
        "Εξυπηρέτηση σε όλο τον Νομό Ηλείας",
      ],
      image: "/istoselida/1000013250.png",
      pageUrl: "/insurance",
    },
    "Rent a Car - Leasing": {
      title: "Ενοικιάσεις Αυτοκινήτων — LOUMITIS Rent A Car",
      description:
        "Ενοικίαση αυτοκινήτων & ευέλικτο leasing στον Πύργο, Κατάκολο, Αρχαία Ολυμπία & όλο τον Νομό Ηλείας.",
      detailedDescription:
        "Η LOUMITIS Rent A Car προσφέρει ενοικιάσεις αυτοκινήτων και ευέλικτα προγράμματα leasing στον Πύργο, το Κατάκολο, την Αρχαία Ολυμπία, την Αμαλιάδα και όλο τον Νομό Ηλείας. Διαθέτουμε σύγχρονα και ασφαλή αυτοκίνητα για ιδιώτες, επαγγελματίες, ταξίδια και αντικατάσταση οχήματος.",
      features: [
        "Ενοικιάσεις αυτοκινήτων σε Πύργο, Κατάκολο, Αρχαία Ολυμπία & Ηλεία",
        "Νέα, ασφαλή και οικονομικά αυτοκίνητα",
        "Ημερήσια, εβδομαδιαία & μηνιαία πακέτα για ιδιώτες & εταιρείες",
        "Πρόγραμμα «Νέο αυτοκίνητο κάθε χρόνο» (ετήσιο leasing)",
        "Όχημα αντικατάστασης & επαγγελματική κάλυψη",
      ],
      image: "/istoselida/rental.jpeg",
      pageUrl: "/rental",
    },
  };

  // 1. Desktop Dropdowns
  const desktopNav = document.querySelector("header nav");
  let activeDropdown = null;

  function closeAllDropdowns() {
    if (!desktopNav) return;
    desktopNav.querySelectorAll(".lm-dropdown").forEach((d) => d.remove());
    desktopNav.querySelectorAll("button svg").forEach((svg) => {
      svg.style.transform = "";
    });
    activeDropdown = null;
  }

  if (desktopNav) {
    desktopNav.querySelectorAll("button").forEach((btn) => {
      const label = btn.textContent.trim();
      const items = DROPDOWNS[label];
      if (!items) return;

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const wasSame = activeDropdown === label;
        closeAllDropdowns();
        if (wasSame) return;

        const wrap = btn.closest("div.relative") || btn.parentElement;
        const menu = document.createElement("div");
        menu.className = "lm-dropdown";
        menu.innerHTML = items
          .map(
            (it) =>
              `<a href="${it.href}" ${
                it.external ? 'target="_blank" rel="noopener noreferrer"' : ""
              } class="lm-dropdown-item">
                <span class="lm-dropdown-title">${it.title}</span>
                <span class="lm-dropdown-desc">${it.desc}</span>
              </a>`
          )
          .join("");
        wrap.appendChild(menu);

        const chev = btn.querySelector("svg");
        if (chev) chev.style.transform = "rotate(180deg)";
        activeDropdown = label;
      });
    });

    document.addEventListener("click", (e) => {
      if (!desktopNav.contains(e.target)) closeAllDropdowns();
    });
  }

  // 2. Mobile Drawer + Sub-menus
  const header = document.querySelector("header");
  const mobileOpenBtn = header ? header.querySelector('button[aria-label="Menu"]') : null;
  const mobileCloseBtn = header ? header.querySelector('button[aria-label="Close"]') : null;
  const mobileDrawer = mobileCloseBtn ? mobileCloseBtn.closest("div.fixed") : null;

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    if (open) {
      mobileDrawer.classList.remove("translate-x-full");
      mobileDrawer.style.transform = "translateX(0)";
      document.body.style.overflow = "hidden";
    } else {
      mobileDrawer.classList.add("translate-x-full");
      mobileDrawer.style.transform = "translateX(100%)";
      document.body.style.overflow = "";
    }
  }

  if (mobileOpenBtn) mobileOpenBtn.addEventListener("click", () => setDrawerOpen(true));
  if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", () => setDrawerOpen(false));

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("nav button").forEach((btn) => {
      const label = btn.textContent.trim();
      const items = DROPDOWNS[label];
      if (!items) return;

      const sub = document.createElement("div");
      sub.className = "lm-mobile-sub";
      sub.innerHTML = items
        .map(
          (it) =>
            `<a href="${it.href}" ${
              it.external ? 'target="_blank" rel="noopener noreferrer"' : ""
            } style="display:block;padding:0.625rem 0.5rem;color:#404040;font-size:0.9375rem;font-weight:500;">
              ${it.title} <span style="display:block;font-size:0.75rem;color:#737373;">${it.desc}</span>
            </a>`
        )
        .join("");
      btn.parentElement.appendChild(sub);

      btn.addEventListener("click", () => {
        const isOpen = sub.classList.toggle("is-open");
        const svg = btn.querySelector("svg");
        if (svg) svg.style.transform = isOpen ? "rotate(90deg)" : "";
      });
    });

    mobileDrawer.querySelectorAll("nav a").forEach((a) => {
      a.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  // 3. Inject Hero Brand Modal ("Επιλέξτε Μάρκα") & Service Modal
  const vehicleModal = document.createElement("div");
  vehicleModal.className = "lm-modal-overlay";
  vehicleModal.hidden = true;
  vehicleModal.setAttribute("role", "dialog");
  vehicleModal.setAttribute("aria-modal", "true");
  vehicleModal.innerHTML = `
    <div class="lm-modal-backdrop" data-close-modal></div>
    <div class="lm-modal-box lm-modal-box--sm">
      <button type="button" data-close-modal aria-label="Κλείσιμο" style="position:absolute;top:1rem;right:1rem;width:2.25rem;height:2.25rem;border-radius:9999px;border:0;background:#f5f5f5;color:#525252;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:1.1rem;">✕</button>
      <div style="text-align:center;margin-bottom:1.5rem;">
        <h2 style="font-size:1.5rem;font-weight:700;color:#111827;margin:0 0 0.5rem;">Επιλέξτε Μάρκα</h2>
        <p style="color:#4b5563;margin:0;font-size:0.95rem;">Διαλέξτε την κατηγορία οχημάτων που σας ενδιαφέρει</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:0.75rem;">
        <a href="https://loumitis.peugeot-hellas.gr/nea-avtokinhta/nea-montela/" target="_blank" rel="noopener noreferrer" data-close-modal
          style="display:flex;align-items:center;justify-content:center;gap:0.75rem;background:#0074E8;color:#ffffff;font-weight:700;padding:1rem 1.5rem;border-radius:1rem;text-decoration:none;box-shadow:0 10px 15px -3px rgba(0,116,232,0.28);">
          Peugeot Οχήματα →
        </a>
        <a href="https://isuzu.gr/el/#Comparison" target="_blank" rel="noopener noreferrer" data-close-modal
          style="display:flex;align-items:center;justify-content:center;gap:0.75rem;background:#ea0002;color:#ffffff;font-weight:700;padding:1rem 1.5rem;border-radius:1rem;text-decoration:none;box-shadow:0 10px 15px -3px rgba(234,0,2,0.28);">
          Isuzu Οχήματα →
        </a>
        <a href="https://loumitis.car.gr/cars/" target="_blank" rel="noopener noreferrer" data-close-modal
          style="display:flex;align-items:center;justify-content:center;gap:0.75rem;background:#171717;color:#ffffff;font-weight:700;padding:0.875rem 1.5rem;border-radius:1rem;text-decoration:none;">
          Μεταχειρισμένα (car.gr) →
        </a>
      </div>
    </div>
  `;
  document.body.appendChild(vehicleModal);

  const serviceModal = document.createElement("div");
  serviceModal.className = "lm-modal-overlay";
  serviceModal.hidden = true;
  serviceModal.setAttribute("role", "dialog");
  serviceModal.setAttribute("aria-modal", "true");
  document.body.appendChild(serviceModal);

  function closeModals() {
    vehicleModal.hidden = true;
    serviceModal.hidden = true;
    document.body.style.overflow = "";
  }

  vehicleModal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModals);
  });

  function openServiceModal(svc) {
    serviceModal.innerHTML = `
      <div class="lm-modal-backdrop" data-close-svc></div>
      <div class="lm-modal-box lm-modal-box--lg">
        <div style="position:relative;height:14rem;background:#171717;overflow:hidden;">
          <img src="${svc.image}" alt="${svc.title}" style="width:100%;height:100%;object-fit:cover;opacity:0.82;" />
          <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.82),rgba(0,0,0,0.2));"></div>
          <button type="button" data-close-svc aria-label="Κλείσιμο" style="position:absolute;top:1rem;right:1rem;width:2.5rem;height:2.5rem;border-radius:9999px;border:0;background:rgba(255,255,255,0.92);color:#171717;cursor:pointer;font-size:1.1rem;font-weight:700;">✕</button>
          <div style="position:absolute;left:1.5rem;right:1.5rem;bottom:1.25rem;">
            <h2 style="font-size:1.75rem;font-weight:700;color:#ffffff;margin:0 0 0.375rem;">${svc.title}</h2>
            <p style="color:rgba(255,255,255,0.9);margin:0;font-size:1rem;">${svc.description}</p>
          </div>
        </div>
        <div style="padding:1.75rem 2rem;">
          <div style="margin-bottom:1.5rem;">
            <h3 style="font-size:1.2rem;font-weight:700;color:#171717;margin:0 0 0.625rem;">Περιγραφή Υπηρεσίας</h3>
            <p style="color:#404040;line-height:1.65;margin:0;">${svc.detailedDescription}</p>
          </div>
          <div style="margin-bottom:1.5rem;">
            <h3 style="font-size:1.2rem;font-weight:700;color:#171717;margin:0 0 1rem;">Χαρακτηριστικά &amp; Υπηρεσίες</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:0.75rem;">
              ${svc.features
                .map(
                  (f) => `<div style="display:flex;align-items:flex-start;gap:0.625rem;padding:0.75rem;background:#fafafa;border-radius:0.5rem;">
                    <span style="color:#16a34a;font-weight:700;flex-shrink:0;">✓</span>
                    <span style="color:#404040;font-size:0.875rem;line-height:1.45;">${f}</span>
                  </div>`
                )
                .join("")}
            </div>
          </div>
          <div style="background:#f5f5f5;border-radius:1rem;padding:1.25rem;margin-bottom:1.5rem;">
            <h3 style="font-size:1.05rem;font-weight:700;color:#171717;margin:0 0 0.375rem;">Επικοινωνία</h3>
            <p style="font-size:0.875rem;color:#525252;margin:0 0 0.625rem;">Για περισσότερες πληροφορίες ή για να κλείσετε ραντεβού:</p>
            <a href="tel:2621025449" style="font-size:1.2rem;font-weight:700;color:#171717;text-decoration:none;">26210 25449</a>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a href="tel:2621025449" style="flex:1;min-width:170px;background:#171717;color:#ffffff;font-weight:600;padding:0.9rem 1.25rem;border-radius:9999px;text-align:center;text-decoration:none;">Καλέστε μας τώρα</a>
            <a href="${svc.pageUrl}" style="flex:1;min-width:170px;background:#e5e5e5;color:#171717;font-weight:600;padding:0.9rem 1.25rem;border-radius:9999px;text-align:center;text-decoration:none;">Δείτε τη σελίδα</a>
            <button type="button" data-close-svc style="flex:0 0 auto;background:#f5f5f5;color:#262626;font-weight:500;padding:0.9rem 1.5rem;border-radius:9999px;border:0;cursor:pointer;">Κλείσιμο</button>
          </div>
        </div>
      </div>
    `;
    serviceModal.querySelectorAll("[data-close-svc]").forEach((el) => {
      el.addEventListener("click", closeModals);
    });
    serviceModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  // Wire Hero button & 6 Services buttons in <main>
  const mainEl = document.querySelector("main");
  if (mainEl) {
    mainEl.querySelectorAll("button").forEach((btn) => {
      const txt = btn.textContent.replace(/\s+/g, " ").trim();
      if (txt.includes("Δείτε τα οχήματα μας")) {
        btn.addEventListener("click", () => {
          vehicleModal.hidden = false;
          document.body.style.overflow = "hidden";
        });
        return;
      }
      const h3 = btn.querySelector("h3");
      if (h3) {
        const key = h3.textContent.trim();
        if (SERVICES_DATA[key]) {
          btn.addEventListener("click", () => openServiceModal(SERVICES_DATA[key]));
        }
      }
    });
  }

  // 4. Floating Right Dock + Scroll-To-Top (deduped across SSR & static subpages)
  document
    .querySelectorAll('div.fixed.right-2, button[aria-label="Scroll to top"]')
    .forEach((el) => el.remove());

  const dock = document.createElement("div");
  dock.className = "lm-floating-dock";
  dock.innerHTML = `
    <nav aria-label="Γρήγορες ενέργειες" class="bg-white/90 sm:bg-neutral-900/90 backdrop-blur-sm rounded-full p-1 sm:p-2 shadow-lg sm:shadow-2xl border border-neutral-200 sm:border-transparent" style="background:rgba(23,23,23,0.92);border-radius:9999px;padding:0.5rem;display:flex;flex-direction:column;gap:0.5rem;box-shadow:0 20px 35px rgba(0,0,0,0.25);">
      <a href="/service" title="Service" style="width:2.75rem;height:2.75rem;background:#262626;color:#ffffff;border-radius:9999px;display:flex;align-items:center;justify-content:center;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/></svg>
      </a>
      <a href="/#contact" title="Τοποθεσία" style="width:2.75rem;height:2.75rem;background:#262626;color:#ffffff;border-radius:9999px;display:flex;align-items:center;justify-content:center;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
      </a>
      <a href="/contact" title="Επικοινωνία" style="width:2.75rem;height:2.75rem;background:#262626;color:#ffffff;border-radius:9999px;display:flex;align-items:center;justify-content:center;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/></svg>
      </a>
    </nav>
  `;
  document.body.appendChild(dock);

  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.type = "button";
  scrollTopBtn.className = "lm-scroll-top is-hidden";
  scrollTopBtn.setAttribute("aria-label", "Scroll to top");
  scrollTopBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>';
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.body.appendChild(scrollTopBtn);

  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("is-hidden", window.scrollY <= 400);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDropdowns();
      closeModals();
      setDrawerOpen(false);
    }
  });
})();
