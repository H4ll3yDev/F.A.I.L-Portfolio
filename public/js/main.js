(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
   * Navegación móvil
   * ---------------------------------------------------------------------- */
  if (header && navToggle && nav) {
    const label = navToggle.querySelector(".sr-only");
    const firstLink = nav.querySelector("a");

    const setOpen = (open) => {
      header.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);

      if (label) {
        label.textContent = open ? "Cerrar menú" : "Abrir menú";
      }
    };

    const close = ({ restoreFocus = false } = {}) => {
      if (!header.classList.contains("is-open")) return;
      setOpen(false);

      if (restoreFocus) {
        navToggle.focus();
      }
    };

    navToggle.addEventListener("click", () => {
      const open = !header.classList.contains("is-open");
      setOpen(open);

      if (open && firstLink) {
        firstLink.focus();
      }
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        close();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        close({ restoreFocus: true });
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) {
        close();
      }
    });

    // Si el viewport cambia a escritorio con el menú abierto, limpiamos el estado.
    window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
      if (event.matches) {
        close();
      }
    });
  }

  /* ------------------------------------------------------------------------
   * Sombra de la cabecera al hacer scroll
   * ---------------------------------------------------------------------- */
  const updateHeader = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
   * Animaciones de entrada
   * ---------------------------------------------------------------------- */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------------
   * Filtros de proyectos
   * ---------------------------------------------------------------------- */
  const filterBar = document.querySelector("[data-filter-bar]");
  const projectGrid = document.querySelector("[data-project-grid]");

  if (filterBar && projectGrid) {
    const buttons = Array.from(filterBar.querySelectorAll("[data-filter]"));
    const cards = Array.from(projectGrid.querySelectorAll("[data-category]"));
    const counter = document.querySelector("[data-project-count]");
    const emptyState = document.querySelector("[data-empty-state]");

    const applyFilter = (filter) => {
      let visible = 0;

      cards.forEach((card) => {
        const matches = filter === "Todos" || card.dataset.category === filter;
        card.hidden = !matches;

        if (matches) {
          card.classList.add("is-visible");
          visible += 1;
        }
      });

      buttons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
      });

      if (counter) {
        counter.textContent = String(visible);
      }

      if (emptyState) {
        emptyState.hidden = visible !== 0;
      }
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        applyFilter(button.dataset.filter || "Todos");
      });
    });
  }

  /* ------------------------------------------------------------------------
   * Currículums: abrir el CV enlazado desde la tarjeta del integrante
   * ---------------------------------------------------------------------- */
  const openLinkedCv = () => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    const target = document.getElementById(id);

    if (target && target.tagName === "DETAILS") {
      target.open = true;
      target.scrollIntoView({
        block: "start",
        behavior: reduceMotion ? "auto" : "smooth"
      });
    }
  };

  window.addEventListener("hashchange", openLinkedCv);
  openLinkedCv();
})();
