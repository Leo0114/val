import Lenis from "lenis";
import "lenis/dist/lenis.css";

/*
  Desplazamiento suave de todo el sitio.

  - Rueda y trackpad: Lenis interpola con un lerp suave (sensación de "peso").
  - Táctil (iOS/Android): se deja el scroll nativo con su inercia; nunca se
    secuestra el dedo (syncTouch: false).
  - Teclado, barra de desplazamiento y "buscar en la página" siguen siendo nativos;
    Lenis se resincroniza solo.
  - prefers-reduced-motion: reduce → Lenis no se monta; scroll 100 % nativo.
  - <dialog> abierto → Lenis se detiene (la página no se desliza por detrás).
*/

/** Mismo carácter que --ease-out-expo: arranca decidido y se posa despacio. */
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

let lenis: Lenis | null = null;
let dialogObserver: MutationObserver | null = null;

function syncWithDialogs() {
  if (!lenis) return;
  if (document.querySelector("dialog[open]")) lenis.stop();
  else lenis.start();
}

function mount() {
  if (lenis) return;

  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085,
    wheelMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,
    // Zonas con su propio scroll (tablas, bloques de código, paneles) se desplazan de forma nativa.
    allowNestedScroll: true,
    // Al ir a otra página, se corta la inercia para que la view transition capture una pantalla quieta.
    stopInertiaOnNavigate: true,
    // Los anclajes se gestionan abajo (con foco accesible y sin el salto nativo).
    anchors: false,
  });

  dialogObserver = new MutationObserver(syncWithDialogs);
  dialogObserver.observe(document.body, {
    subtree: true,
    attributes: true,
    attributeFilter: ["open"],
  });
  syncWithDialogs();
}

function unmount() {
  dialogObserver?.disconnect();
  dialogObserver = null;
  lenis?.destroy();
  lenis = null;
}

/* ——— Enlaces a anclas de la misma página ——— */

function isSamePageHashLink(link: HTMLAnchorElement) {
  if (!link.hash || link.target === "_blank" || link.hasAttribute("download")) return false;
  const url = new URL(link.href, location.href);
  return url.origin === location.origin && url.pathname === location.pathname && url.search === location.search;
}

function resolveTarget(hash: string): HTMLElement | null {
  const id = decodeURIComponent(hash.slice(1));
  if (!id || id === "top") return document.body;
  return document.getElementById(id);
}

/** Lleva el foco al destino (lectores de pantalla y teclado) sin provocar el salto nativo. */
function focusTarget(target: HTMLElement) {
  if (target === document.body) return;
  if (!target.matches("a[href], button, input, select, textarea, [tabindex]")) {
    target.setAttribute("tabindex", "-1");
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  target.focus({ preventScroll: true });
}

function scrollToHash(hash: string) {
  const target = resolveTarget(hash);
  if (!target) return false;

  if (hash !== location.hash) history.pushState(null, "", hash);
  focusTarget(target);

  if (lenis) {
    lenis.scrollTo(target === document.body ? 0 : target, {
      duration: 1.4,
      easing: easeOutExpo,
    });
  } else {
    // Sin Lenis (movimiento reducido): el CSS decide si el salto es suave o instantáneo.
    target.scrollIntoView({ block: "start" });
  }
  return true;
}

function onClick(event: MouseEvent) {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = (event.target as Element | null)?.closest?.("a[href]");
  if (!(link instanceof HTMLAnchorElement) || !isSamePageHashLink(link)) return;
  if (!resolveTarget(link.hash)) return;

  event.preventDefault();

  // Enlace dentro de un <dialog> (menú): primero se cierra la cortina, luego viajamos.
  const dialog = link.closest("dialog");
  if (dialog?.open) {
    dialog.addEventListener("close", () => requestAnimationFrame(() => scrollToHash(link.hash)), { once: true });
    return;
  }

  scrollToHash(link.hash);
}

/* ——— Arranque ——— */

export function initSmoothScroll() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const apply = () => (reducedMotion.matches ? unmount() : mount());
  apply();
  reducedMotion.addEventListener("change", apply);

  document.addEventListener("click", onClick);

  // Volver con el botón "atrás" desde la bfcache: medidas frescas.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) lenis?.resize();
  });
}
