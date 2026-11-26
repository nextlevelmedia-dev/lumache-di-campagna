"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { MessageCircle, Clock } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { whatsappLink } from "@/lib/whatsapp";

const valueProps = [
  "Scopri le disponibilità del momento",
  "Chiedici informazioni senza impegno",
  "Parla direttamente con noi su WhatsApp",
];

const finalImages = [
  "/images/final-recap-iuvenes.jpg",
  "/images/benefit2.webp",
  "/images/cosmetics/crema-viso-4x3.jpg",
];

const textContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const textItem = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const buttonItem = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
      delay: 0.35,
    },
  },
};

const collageContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const collageItem = {
  hidden: {
    opacity: 0,
    scale: 1.08,
    clipPath: "inset(100% 0% 0% 0%)",
  },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

function FinalCollage({
  images,
}: {
  images: string[];
}) {
  return (
    <motion.div
      variants={collageContainer}
      initial="hidden"
      whileInView="show"
      className="grid grid-cols-2 gap-3 sm:gap-4"
    >
      {/* FOTO PRINCIPALE */}
      <motion.div
        variants={collageItem}
        className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/20 bg-white/5 shadow-2xl shadow-black/20"
      >
        <Image
          src={images[0]}
          alt="Prodotti Lumache di Campagna"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </motion.div>

      {/* FOTO SECONDARIA SINISTRA */}
      <motion.div
        variants={collageItem}
        className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-white/20 bg-white/5 shadow-xl shadow-black/15"
      >
        <Image
          src={images[1]}
          alt="Dettaglio dei prodotti Lumache di Campagna"
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </motion.div>

      {/* FOTO SECONDARIA DESTRA */}
      <motion.div
        variants={collageItem}
        className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-white/20 bg-white/5 shadow-xl shadow-black/15"
      >
        <Image
          src={images[2]}
          alt="Prodotti dell'Azienda Agricola Doninelli"
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-[var(--green)] py-20 lg:py-28">
      {/* BACKGROUND */}
      <div className="absolute inset-0 opacity-[0.08] [background-image:radial-gradient(circle_at_15%_15%,#ffffff_0,transparent_35%),radial-gradient(circle_at_85%_85%,#ffffff_0,transparent_35%)]" />

      <Container className="relative">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* =========================
              COLONNA SINISTRA
          ========================== */}
          <motion.div
            variants={textContainer}
            initial="hidden"
            whileInView="show"
            viewport={{
              once: true,
              amount: 0,
            }}
          >
            <motion.div
              variants={textItem}
              className="mb-6 flex items-center gap-4"
            >
              <span className="h-px w-12 bg-white/40" />

              <p className="font-sans text-xs font-bold uppercase tracking-[0.32em] text-white/70">
                SCOPRI I NOSTRI PRODOTTI
              </p>
            </motion.div>

            <motion.div variants={textItem}>
              <SplitTitle
                as="h2"
                scrollTrigger={true}
                className="heading-display text-[2.25rem] leading-[1.2] text-white sm:text-[2.75rem] lg:text-[3.25rem]"
              >
                Porta a casa un pezzo della nostra terra
              </SplitTitle>
            </motion.div>

            <motion.p
              variants={textItem}
              className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/70"
            >
              Hai visto chi siamo e cosa facciamo. Ora non resta
              che scegliere ciò che fa per te. Scrivici: saremo
              felici di raccontarti di più e aiutarti nella
              scelta.
            </motion.p>

            <motion.div
              variants={textItem}
              className="mt-8 flex flex-col gap-3"
            >
              {valueProps.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 sm:gap-3"
                >
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    className="h-5 w-5 shrink-0 overflow-visible text-white sm:h-7 sm:w-7"
                    aria-hidden="true"
                  >
                    <path
                      d="
                        M 5 25
                        C 9 27, 14 32, 18.5 39
                        C 22 30, 27 21, 33 14
                        C 36.5 10, 40.5 6.5, 44 4
                      "
                      stroke="currentColor"
                      strokeWidth="2.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>

                  <span className="text-[15px] text-white/80">
                    {item}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={buttonItem}
              className="mt-9"
            >
              <Button
                href={whatsappLink(
                  "Ciao, vorrei ricevere informazioni sui prodotti di Lumache di Campagna.",
                )}
                variant="secondary"
                className="gap-2"
              >
                <MessageCircle size={18} />
                Richiedi informazioni
              </Button>

              <div className="mt-4 flex items-center gap-2 text-[13px] text-white/50">
                <Clock size={14} />

                <span>
                  Rispondiamo in poche ore
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* =========================
              COLONNA DESTRA
              COLLAGE 3 FOTO
          ========================== */}
          <FinalCollage images={finalImages} />
        </div>
      </Container>
    </section>
  );
}