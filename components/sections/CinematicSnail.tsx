"use client";

import { useEffect, useRef, useState } from "react";
import NextImage from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowRight } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  SEZIONE CINEMATOGRAFICA GUIDATA DALLO SCROLL                       */
/*                                                                     */
/*  Il video reale dell'allevamento è scomposto in fotogrammi e        */
/*  disegnato su <canvas>: è lo scroll a muovere la camera (avanti e   */
/*  indietro). Sopra, una "camera virtuale" aggiunge zoom e rotazione. */
/*                                                                     */
/*  Performance: i fotogrammi si scaricano solo dopo il primo scroll   */
/*  e quando la sezione è vicina → nessun impatto su LCP/Lighthouse.   */
/* ------------------------------------------------------------------ */

const FRAME_COUNT = 96;
const categories = [
  {
    eyebrow: "Materia prima",
    title: "Lumache sfuse",
    href: "#lumache-sfuse",
    image: "/images/zoomgallery6.webp",
    position: "50% 40%",
  },
  {
    eyebrow: "Gastronomia",
    title: "Lumache in vasetto",
    href: "#lumache-vasetto",
    image: "/images/hero/prodotti-autentici.webp",
    position: "50% 45%",
  },
  {
    eyebrow: "Cosmesi",
    title: "Cosmetici alla bava",
    href: "#cosmetici-bava",
    image: "/images/cosmetics/linea-iuvenes.jpg",
    position: "50% 50%",
  },
];

const POSTER_SRC = "/images/cinematic/campo-poster.jpg";
const POSTER_MOBILE_SRC = "/images/cinematic/campo-poster-mobile.jpg";

// "d" = video orizzontale (desktop), "m" = video verticale (mobile)
const frameSrc = (set: "d" | "m", i: number) =>
  `/images/cinematic/campo/${set}-${String(i + 1).padStart(3, "0")}.webp`;

const smoothstep = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

function Chapter({
  progress,
  range,
  eyebrow,
  title,
  text,
}: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  eyebrow: string;
  title: string;
  text: string;
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, [range[0], range[1], range[3]], [28, 0, -16]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="pointer-events-none absolute bottom-[12vh] left-6 right-6 will-change-transform sm:left-8 sm:right-auto sm:max-w-xl lg:bottom-[14vh]"
    >
      <div className="flex items-center gap-3 font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-white/70">
        <span>{eyebrow}</span>
      </div>

      <h2 className="heading-display mt-5 text-balance text-[2rem] leading-[1.1] text-white sm:text-[2.6rem] lg:text-[3.2rem]">
        {title}
      </h2>

      <p className="mt-4 max-w-md font-sans text-[15px] leading-relaxed text-white/75 sm:text-[17px]">
        {text}
      </p>
    </motion.div>
  );
}

export function CinematicSnail() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progress = useMotionValue(0);

  /* ---------- disegno fotogramma ---------- */

  const draw = () => {
    rafRef.current = null;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const p = progressRef.current;
    // il video scorre nel primo 88% dello scroll
    const target = Math.round(Math.min(1, p / 0.88) * (FRAME_COUNT - 1));

    let img: HTMLImageElement | null = null;
    for (let d = 0; d < FRAME_COUNT && !img; d++) {
      const a = framesRef.current[target - d];
      const b = framesRef.current[target + d];
      if (a?.complete && a.naturalWidth) img = a;
      else if (b?.complete && b.naturalWidth) img = b;
    }
    if (!img) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const s = Math.max(cw / iw, ch / ih);
    const w = iw * s;
    const h = ih * s;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  };

  const requestDraw = () => {
    if (rafRef.current == null) rafRef.current = requestAnimationFrame(draw);
  };

  // le foto dei riquadri finali si caricano solo verso la fine
  const [showCards, setShowCards] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.55 && !showCards) setShowCards(true);
    progressRef.current = v;
    progress.set(v);
    requestDraw();
  });

  /* ---------- dimensioni canvas ---------- */

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      requestDraw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- caricamento differito dei fotogrammi ---------- */

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let cancelled = false;
    let started = false;
    let near = false;
    let interacted = window.scrollY > 0;

    const load = () => {
      if (started || !near || !interacted) return;
      started = true;
      // video verticale sugli schermi verticali, orizzontale altrove
      const set = window.matchMedia("(max-aspect-ratio: 1/1)").matches ? "m" : "d";
      framesRef.current = new Array(FRAME_COUNT).fill(null);

      // prima fotogrammi sparsi (subito "scrubbabile"), poi il resto
      const order: number[] = [];
      for (const step of [12, 6, 3, 1]) {
        for (let i = 0; i < FRAME_COUNT; i += step) {
          if (!order.includes(i)) order.push(i);
        }
      }

      let cursor = 0;
      const next = () => {
        if (cancelled || cursor >= order.length) return;
        const i = order[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.src = frameSrc(set, i);
        img.onload = img.onerror = () => {
          requestDraw();
          next();
        };
        framesRef.current[i] = img;
      };
      for (let k = 0; k < 4; k++) next();
    };

    const onFirstInteraction = () => {
      interacted = true;
      load();
    };
    window.addEventListener("scroll", onFirstInteraction, { once: true, passive: true });
    window.addEventListener("pointerdown", onFirstInteraction, { once: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          near = true;
          load();
        }
      },
      { rootMargin: "1000px 0px" }
    );
    observer.observe(section);

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onFirstInteraction);
      window.removeEventListener("pointerdown", onFirstInteraction);
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- camera virtuale sopra al video ---------- */

  // zoom in profondità + rotazione lenta: amplifica il movimento del video
  const portraitRef = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-aspect-ratio: 1/1)");
    const update = () => {
      portraitRef.current = mq.matches;
      progress.set(progress.get() + 0.000001);
      requestDraw();
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const camScaleLandscape = (v: number) =>
    v < 0.35 ? 1.35 - 0.23 * smoothstep(v / 0.35)
    : v < 0.9 ? 1.12 + 0.13 * smoothstep((v - 0.35) / 0.55)
    : 1.25 + 0.65 * smoothstep((v - 0.9) / 0.1);
  const camScalePortrait = (v: number) =>
    v < 0.35 ? 1.15 - 0.1 * smoothstep(v / 0.35)
    : v < 0.9 ? 1.05 + 0.1 * smoothstep((v - 0.35) / 0.55)
    : 1.15 + 0.6 * smoothstep((v - 0.9) / 0.1);

  const camScale = useTransform(progress, (v) =>
    portraitRef.current ? camScalePortrait(v) : camScaleLandscape(v)
  );
  const camRotate = useTransform(progress, (v) => {
    const r = v < 0.5 ? -4 + 4 * (v / 0.5) : v < 0.9 ? 3 * ((v - 0.5) / 0.4) : 3 + 5 * ((v - 0.9) / 0.1);
    return portraitRef.current ? r * 0.5 : r;
  });
  const camX = useTransform(progress, [0, 0.5, 1], ["3%", "0%", "-2%"]);


  const veil = useTransform(progress, [0, 0.2, 0.85], [0.05, 0.2, 0.3]);
  const greenFade = useTransform(progress, [0.9, 0.97], [0, 1]);
  const finalOpacity = useTransform(progress, [0.88, 0.95], [0, 1]);
  const finalScale = useTransform(progress, [0.88, 1], [0.97, 1]);
  const finalY = useTransform(progress, [0.88, 1], [50, 0]);
  const finalPointer = useTransform(finalOpacity, (o) =>
    o > 0.6 ? "auto" : "none"
  );
  const progressHeight = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      aria-label="Il nostro allevamento"
      className="relative h-[400vh] bg-[var(--green)] lg:h-[440vh]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#1d2a18]">
        <motion.div
          style={{ scale: camScale, rotate: camRotate, x: camX }}
          className="absolute inset-0 will-change-transform"
        >
          {/* poster finché arrivano i fotogrammi */}
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-cover bg-center [@media(min-aspect-ratio:1/1)]:block"
            style={{ backgroundImage: `url(${POSTER_SRC})` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center [@media(min-aspect-ratio:1/1)]:hidden"
            style={{ backgroundImage: `url(${POSTER_MOBILE_SRC})` }}
          />
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          />
        </motion.div>

        <motion.div
          style={{ opacity: veil }}
          className="pointer-events-none absolute inset-0 bg-black"
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />


        <div className="absolute inset-0 mx-auto max-w-7xl px-6 sm:px-8">
          <Chapter
            progress={progress}
            range={[0.04, 0.12, 0.3, 0.38]}
            eyebrow="Il nostro allevamento"
            title="Ogni lumaca cresce nella nostra azienda agricola."
            text="Seguiamo con attenzione ogni fase, dalla crescita alla raccolta, nel rispetto dei tempi biologici della lumaca e del suo ambiente."
          />

          <Chapter
            progress={progress}
            range={[0.46, 0.54, 0.72, 0.8]}
            eyebrow="Il nostro metodo"
            title="Il tempo giusto, senza forzature."
            text="Allevamento all'aperto e cura quotidiana: selezioniamo a mano la materia prima destinata ai nostri prodotti."
          />
        </div>

        <motion.div
          style={{ opacity: greenFade }}
          className="pointer-events-none absolute inset-0 bg-[var(--green)]"
        />

        <motion.div
          style={{
            opacity: finalOpacity,
            scale: finalScale,
            y: finalY,
            pointerEvents: finalPointer,
          }}
          className="absolute inset-0 flex flex-col justify-center pb-4 pt-24 sm:pt-28"
        >
          <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
            <div className="flex items-center justify-center gap-3 font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-white/70">
              <span>Dalla nostra terra</span>
            </div>
            <h2 className="heading-display mx-auto mt-4 max-w-3xl text-balance text-center text-[1.7rem] leading-[1.12] text-white sm:text-[2.4rem] lg:text-[3rem]">
              Specialità gastronomiche e cosmetici alla bava, da un&apos;unica filiera.
            </h2>

            <div className="mt-5 grid gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-5">
              {categories.map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="group relative block h-[20.5svh] overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-2xl shadow-black/20 sm:h-[44vh] sm:max-h-[420px]"
                >
                  {showCards && (
                  <NextImage
                    src={c.image}
                    alt={c.title}
                    fill
                    sizes="(max-width: 640px) 90vw, 30vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                    style={{ objectPosition: c.position }}
                  />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-6">
                    <div>
                      <p className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-white/70">
                        {c.eyebrow}
                      </p>
                      <p className="heading-display mt-1.5 text-[1.45rem] leading-tight text-white sm:text-[1.9rem]">
                        {c.title}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[var(--green)] transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="pointer-events-none absolute right-5 top-1/2 hidden h-40 w-px -translate-y-1/2 bg-white/15 sm:block lg:right-8">
          <motion.div style={{ height: progressHeight }} className="w-px bg-white/80" />
        </div>
      </div>
    </section>
  );
}
