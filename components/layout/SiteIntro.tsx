import Image from "next/image";

/**
 * Intro con logo, solo CSS (nessun JS client).
 * - Viene mostrata una sola volta per sessione: lo script inline in <head>
 *   imposta html[data-intro] prima del primo paint (vedi app/layout.tsx).
 * - Usa la stessa immagine e le stesse dimensioni del logo nell'header,
 *   così il browser la scarica una volta sola (già in preload).
 * - È un overlay fixed: non sposta il layout (CLS 0) e non blocca il
 *   rendering della pagina sottostante.
 */
export function SiteIntro() {
  return (
    <div className="site-intro" aria-hidden="true">
      <div className="site-intro__inner">
        <Image
          src="/logo/logo-lumache-di-campagna.webp"
          alt=""
          width={88}
          height={88}
          className="site-intro__logo"
        />
        <span className="site-intro__line" />
      </div>
    </div>
  );
}

/** Decide prima del primo paint se mostrare l'intro. */
export const introScript = `(function(){try{var d=document.documentElement;var f=/[?&]intro(=|&|$)/.test(location.search);if(!f&&(sessionStorage.getItem("ldc-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)){d.setAttribute("data-intro","skip");return}sessionStorage.setItem("ldc-intro","1");d.setAttribute("data-intro","play")}catch(e){}})()`;
