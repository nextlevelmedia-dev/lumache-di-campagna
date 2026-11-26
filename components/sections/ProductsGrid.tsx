"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { whatsappLink } from "@/lib/whatsapp";

type NutritionRow = {
  label: string;
  value: string;
};

type Product = {
  name: string;
  image: string;
  description: string;
  ingredients: string;
  format: string;
  storage: string;
  usage: string;
  warnings?: string;
  nutrition?: NutritionRow[];
};

const looseSnail: Product = {
  name: "Lumache sfuse al kg",
  image: "/images/products/13.png",
  description:
    "Lumache selezionate e preparate con cura, vendute sfuse e pesate al momento. Ideali per chi desidera cucinarle secondo la propria ricetta tradizionale.",
  ingredients:
    "Lumache fresche selezionate. Informazioni definitive sul prodotto da confermare.",
  format: "Vendita al kg",
  storage:
    "Conservare secondo le indicazioni fornite al momento dell'acquisto. Prodotto fresco.",
  usage:
    "Da preparare e cucinare prima del consumo secondo la ricetta desiderata.",
};

const jarProducts: Product[] = [
  {
    name: "Lumache al naturale",
    image: "/images/products/lumachealnaturale.webp",
    description:
      "La versione più essenziale, pensata per chi vuole ritrovare il gusto autentico della lumaca. Una preparazione semplice e versatile, ideale come base per numerose ricette.",
    ingredients:
      "Lumache specie Helix Aspersa Maxima, acqua, sale. Potrebbe contenere gusci.",
    format: "300 g peso netto · 150 g peso sgocciolato",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "282 kJ / 67 kcal" },
      { label: "Grassi", value: "1,7 g" },
      { label: "di cui acidi saturi", value: "1,7 g" },
      { label: "Carboidrati", value: "0 g" },
      { label: "di cui zuccheri", value: "0 g" },
      { label: "Fibre", value: "0 g" },
      { label: "Proteine", value: "12,9 g" },
      { label: "Sale", value: "1 g" },
    ],
  },
  {
    name: "Lumache trifolate",
    image: "/images/products/lumachetrifolate.webp",
    description:
      "Una ricetta ricca e profumata, dove le lumache incontrano olio extravergine di oliva, aglio, scalogno e prezzemolo. Un gusto deciso ma equilibrato, pronto da portare in tavola in pochi minuti.",
    ingredients:
      "Lumache specie Helix Aspersa Maxima (52%), olio extravergine di oliva (40%), aglio, scalogno, prezzemolo, sale, pepe. Potrebbe contenere gusci.",
    format: "300 g peso netto",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "625 kJ / 155 kcal" },
      { label: "Grassi", value: "11,5 g" },
      { label: "di cui acidi saturi", value: "1,4 g" },
      { label: "Carboidrati", value: "0,4 g" },
      { label: "di cui zuccheri", value: "0,3 g" },
      { label: "Fibre", value: "0,5 g" },
      { label: "Proteine", value: "11,1 g" },
      { label: "Sale", value: "1,0 g" },
    ],
  },
  {
    name: "Ragù di lumache",
    image: "/images/products/ragudilumache.webp",
    description:
      "Un ragù dal carattere rustico e avvolgente, preparato con pomodoro, lumache, olio extravergine di oliva e vino rosso. Pensato per dare un sapore originale e intenso ai piatti della tradizione.",
    ingredients:
      "Polpa di pomodoro (pomodori pelati, succo di 52% pomodoro, correttore di acidità, acido citrico), lumache specie Aspersa Maxima (25%), olio extravergine di oliva (10%), vino rosso (contiene solfiti), carote, cipolle, sedano, sale, aglio, aromi naturali. Potrebbe contenere gusci.",
    format: "300 g peso netto",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "488 kJ / 118 kcal" },
      { label: "Grassi", value: "9,7 g" },
      { label: "di cui acidi saturi", value: "1,9 g" },
      { label: "Carboidrati", value: "2,2 g" },
      { label: "di cui zuccheri", value: "1,9 g" },
      { label: "Fibre", value: "0,2 g" },
      { label: "Proteine", value: "4,5 g" },
      { label: "Sale", value: "1,2 g" },
    ],
  },
  {
    name: "Lumache alle erbette",
    image: "/images/products/lumachealleerbette.webp",
    description:
      "Una preparazione saporita in cui le lumache si uniscono alla delicatezza della bieta dolce, arricchita da porro, speck e burro. Una ricetta dal gusto pieno e avvolgente.",
    ingredients:
      "Bieta dolce (46%), lumache specie Aspersa Maxima (30%), olio extra vergine di oliva, burro, porro, speck (3%), sale, pepe. Potrebbe contenere gusci.",
    format: "300 g peso netto",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "694 kJ / 166 kcal" },
      { label: "Grassi", value: "12,6 g" },
      { label: "di cui acidi saturi", value: "6,3 g" },
      { label: "Carboidrati", value: "3,9 g" },
      { label: "di cui zuccheri", value: "3,8 g" },
      { label: "Fibre", value: "0,7 g" },
      { label: "Proteine", value: "9,3 g" },
      { label: "Sale", value: "1,8 g" },
    ],
  },
  {
    name: "Lumache alle verdure",
    image: "/images/products/lumachealleverdure.webp",
    description:
      "Una ricetta colorata e genuina che abbina le lumache a carote, porri, cipolla e sedano. Il vino bianco e gli aromi completano una preparazione dal gusto morbido e armonioso.",
    ingredients:
      "Lumache specie Aspersa Maxima (30%), carote (10%), porri (10%), cipolla (10%), sedano, olio di oliva, lardo trito, vino bianco, concentrato di pomodoro, sale, aglio, aromi naturali. Potrebbe contenere gusci.",
    format: "300 g peso netto",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "685 kJ / 165 kcal" },
      { label: "Grassi", value: "15,7 g" },
      { label: "di cui acidi saturi", value: "8,6 g" },
      { label: "Carboidrati", value: "3,2 g" },
      { label: "di cui zuccheri", value: "3,0 g" },
      { label: "Fibre", value: "1,7 g" },
      { label: "Proteine", value: "4,8 g" },
      { label: "Sale", value: "1,3 g" },
    ],
  },
  {
    name: "Lumache ai funghi",
    image: "/images/products/lumacheaifunghi.webp",
    description:
      "Una ricetta dal gusto intenso e boschivo, in cui le lumache incontrano i funghi e una delicata base di pomodoro, porro, scalogno e aglio.",
    ingredients:
      "Funghi (pholiota mutabilis) (49%), polpa di lumache (30%), olio di oliva (10%), pomodoro in pezzi (pomodoro), porro, scalogno, aglio, sale. Potrebbe contenere gusci.",
    format: "300 g peso netto",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "522 kJ / 125 kcal" },
      { label: "Grassi", value: "10,6 g" },
      { label: "di cui acidi saturi", value: "0,5 g" },
      { label: "Carboidrati", value: "1,5 g" },
      { label: "di cui zuccheri", value: "0,6 g" },
      { label: "Fibre", value: "1,6 g" },
      { label: "Proteine", value: "5,0 g" },
      { label: "Sale", value: "1,1 g" },
    ],
  },
  {
    name: "Lumache agli spinaci",
    image: "/images/products/lumacheaglispinaci.webp",
    description:
      "Una preparazione morbida e saporita che unisce le lumache agli spinaci, con burro, porro e Grana Padano. Una ricetta equilibrata dal carattere delicato.",
    ingredients:
      "Spinaci (47%), lumache specie Aspersa Maxima (30%), burro, olio di oliva, porro, grana padano, sale, pepe. Potrebbe contenere gusci.",
    format: "300 g peso netto",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "694 kJ / 166 kcal" },
      { label: "Grassi", value: "12,6 g" },
      { label: "di cui acidi saturi", value: "6,3 g" },
      { label: "Carboidrati", value: "3,9 g" },
      { label: "di cui zuccheri", value: "3,8 g" },
      { label: "Fibre", value: "0,7 g" },
      { label: "Proteine", value: "9,3 g" },
      { label: "Sale", value: "1,3 g" },
    ],
  },
  {
    name: "Lumache alla arrabbiata",
    image: "/images/products/lumacheallaarrabbiata.webp",
    description:
      "Una ricetta vivace e decisa, con pomodoro e peperoncino ad accompagnare il gusto delle lumache. Pensata per chi ama i sapori più intensi e leggermente piccanti.",
    ingredients:
      "Polpa di pomodoro (30%), lumache specie Aspersa Maxima (30%), olio di oliva (10%), cipolla (2%), sedano (2%), carote (2%), vino bianco, sale, aglio, aromi naturali, peperoncino. Potrebbe contenere gusci.",
    format: "300 g peso netto",
    storage:
      "Conservare in luogo fresco a temperatura ambiente a vasetto chiuso. Dopo l'apertura conservare in frigorifero a 0/4° per 2-3 giorni.",
    usage:
      "Da consumarsi previa cottura. Cuocere per 4 minuti. Ideale come condimento di pasta, risotti, polenta o crostini.",
    nutrition: [
      { label: "Energia", value: "477 kJ / 114 kcal" },
      { label: "Grassi", value: "8,6 g" },
      { label: "di cui acidi saturi", value: "0,6 g" },
      { label: "Carboidrati", value: "3,9 g" },
      { label: "di cui zuccheri", value: "2,7 g" },
      { label: "Fibre", value: "0,8 g" },
      { label: "Proteine", value: "4,8 g" },
      { label: "Sale", value: "1,1 g" },
    ],
  },
];

const COSMETIC_WARNINGS =
  "Prodotto cosmetico per uso esterno. Non utilizzare in caso di ipersensibilità o allergia a uno o più componenti. Non ingerire. Evitare il contatto con occhi e mucose. Sospendere l'uso in caso di irritazione persistente. Tenere fuori dalla portata dei bambini.";

const COSMETIC_STORAGE =
  "Conservare in un luogo fresco e asciutto, lontano da fonti di calore e luce diretta.";

const creamProducts: Product[] = [
  {
    name: "Crema viso idratante",
    image: "/images/cosmetics/crema-viso-idratante.jpg",
    description:
      "Rigenerante e tonificante, con il 70% di bava di lumaca. Trattamento quotidiano ad azione idratante e rigenerante: la bava di lumaca aiuta a migliorare elasticità, tono e compattezza della pelle, lasciandola morbida, nutrita e visibilmente più luminosa.",
    ingredients:
      "Snail secretion filtrate, Aqua, Cetyl alcohol, Dicaprylyl carbonate, Glycerin, Ceteareth-20, Tocopheryl acetate, Hydrolyzed elastin, Aesculus Hippocastanum seed extract, Centella asiatica extract, Urtica dioica extract, Propylene glycol, Parfum, Glucose, Sorbitol, Sodium glutamate, Sodium Hyaluronate, Pentylene glycol, Urea, Glycine, Hydrolyzed wheat protein, Lactic acid, Panthenol, Linalool, Hydroxyisohexyl 3-cyclohexene carboxaldehyde, Limonene, Benzyl alcohol, Ethylhexylglycerin.",
    format: "Vaso in vetro da 50 ml (1.69 fl. oz.)",
    storage: COSMETIC_STORAGE,
    usage:
      "Applicare sulla pelle massaggiando delicatamente fino a completo assorbimento.",
    warnings: COSMETIC_WARNINGS,
  },
  {
    name: "Crema mani",
    image: "/images/cosmetics/crema-mani.jpg",
    description:
      "Nutriente e riparatrice, con pura bava di lumaca, melograno, vitamina E e mandorle dolci. Crema mani ad azione completa, studiata per contrastare secchezza, arrossamenti e macchie cutanee. La sua formula ricca e nutriente leviga e protegge la pelle, rendendola morbida e uniforme.",
    ingredients:
      "Aqua, Prunus Amygdalus Dulcis Oil, Snail Secretion Filtrate, Butyrospermum Parkii Butter, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Propylene Glycol, Glyceryl Stearate, Stearyl Alcohol, Cetyl Alcohol, Glycerin, Stearic Acid, Punica Granatum fruit extract, Tocopherol, Phenoxyethanol, Ethylhexylglycerin, Sodium Lauroyl Glutamate, Cellulose Gum, Centella Asiatica Extract, Parfum, Xanthan Gum.",
    format: "Tubo da 100 ml (3.38 fl. oz.)",
    storage: COSMETIC_STORAGE,
    usage:
      "Applicare una piccola quantità di prodotto sulle mani pulite e asciutte, massaggiando fino a completo assorbimento. Ripetere l'applicazione ogni volta che se ne sente il bisogno, soprattutto dopo il lavaggio delle mani o in caso di pelle particolarmente secca.",
    warnings: COSMETIC_WARNINGS,
  },
  {
    name: "Mousse detergente",
    image: "/images/cosmetics/mousse-detergente.jpg",
    description:
      "Idratante e lenitiva, 100% naturale, con bava di lumaca, calendula e camomilla. Una mousse soffice come una nuvola che deterge in profondità rispettando l'equilibrio cutaneo e preservando il naturale film idrolipidico. La glicerina vegetale amplifica l'azione idratante e protettiva, lasciando la pelle pura, vellutata e intensamente idratata.",
    ingredients:
      "Chamomilla Recutita Flower Water*, Calendula Officinalis Flower Water*, Snail Secretion Filtrate, Cocamidopropyl betaine, Glycerin, Chamomilla Recutita Flower Extract*, Calendula Officinalis Extract*, Lactic Acid, Ascorbic acid, Tocopherol, Benzyl Alcohol, Ethylhexylglycerin. *Da agricoltura biologica.",
    format: "Flacone con dispenser da 150 ml (5.07 fl. oz.)",
    storage: COSMETIC_STORAGE,
    usage:
      "Massaggiare la mousse sulla pelle umida con movimenti delicati, quindi risciacquare con acqua tiepida. Ripetere mattina e sera per una detersione quotidiana di bellezza.",
    warnings:
      "Prodotto cosmetico per uso esterno. Non utilizzare in caso di ipersensibilità o allergia a uno o più componenti. Non ingerire. Evitare il contatto con occhi e mucose; in caso di contatto, risciacquare abbondantemente con acqua. Tenere fuori dalla portata dei bambini.",
  },
  {
    name: "Scrub viso anti età",
    image: "/images/cosmetics/scrub-viso-anti-eta.jpg",
    description:
      "Effetto setificante, 100% naturale, con microsfere di albicocca. Texture cremosa e vellutata dal delicato profumo naturale: le microsfere di albicocca esfoliano dolcemente la pelle, mentre la bava di lumaca rinnova l'incarnato. L'olio di jojoba nutre con vitamine e antiossidanti, mentre vite rossa e glicina donano un effetto seta.",
    ingredients:
      "Aqua, Vitis vinifera seed oil, Prunus Armeniaca seed powder, Snail secretion filtrate, Glycerin, Cetearyl alcohol, Sodium cetearyl sulfate, Cetyl alcohol, Ethylhexyl stearate, Simmondsia Chinensis seed oil, Glucose, Sorbitol, Sodium glutamate, Urea, Glycine, Hydrolyzed wheat protein, Parfum, Lactic acid, Panthenol, Benzyl alcohol, Ethylhexylglycerin.",
    format: "Vaso da 100 ml (3.38 fl. oz.)",
    storage: COSMETIC_STORAGE,
    usage:
      "Applicare il prodotto dopo un'accurata detersione, massaggiare delicatamente fino a completa esfoliazione e asportare.",
    warnings: COSMETIC_WARNINGS,
  },
  {
    name: "Maschera viso levigante",
    image: "/images/cosmetics/maschera-viso-levigante.jpg",
    description:
      "Idratante, illuminante e tonificante. Trattamento viso in tessuto formulato con bava di lumaca, acido ialuronico, allantoina e aloe vera. Lascia la pelle morbida, luminosa e levigata. Senza parabeni, paraffinum, petrolatum, siliconi, SLES, SLS, BHT/BHA, coloranti.",
    ingredients:
      "Aqua [Water], Glycerin, Butylene glycol, Snail secretion filtrate, Phenoxyethanol, Isononyl isononanoate, Polyglyceryl-4 caprylate/caprate, Polyglyceryl-4 laurate/sebacate, Ethylhexylglycerin, Sodium polyacrylate, Allantoin, Aloe barbadensis leaf juice, Ethylhexyl stearate, Parfum [Fragrance], C18-22 hydroxyalkyl hydroxypropyl guar, Centaurea cyanus flower extract, Benzyl alcohol, Ethylhexylglycerin, Phenoxyethanol, Sodium hyaluronate, Potassium sorbate, Sodium benzoate, Citric acid, Linalool.",
    format: "Maschera in tessuto monouso da 15 ml",
    storage: COSMETIC_STORAGE,
    usage:
      "Dopo la detersione applicare la maschera in tessuto facendola aderire bene a tutte le parti del viso. Mantenere in posa per 15 minuti, quindi massaggiare il residuo fino a completo assorbimento. Concludere il trattamento applicando siero e crema specifica.",
  },
  {
    name: "Burro labbra",
    image: "/images/cosmetics/burro-labbra.jpg",
    description:
      "Nutriente e protettivo, con bava di lumaca. Un burrocacao dal delicato aroma naturale, pensato per nutrire, proteggere e rigenerare anche le labbra più screpolate. Dona un immediato sollievo e aiuta a rafforzare la naturale barriera idrolipidica delle labbra, lasciandole morbide e idratate a lungo.",
    ingredients:
      "Ricinus Communis Oil, Simmondsia Chinensis Seed Oil, Candelilla Cera, Octyldodecanol, Cera Alba, Hydrogenated Vegetable Oil, Theobroma Cacao Seed Butter, Prunus Armeniaca Kernel Oil, Olea Europaea Fruit Oil, Plukenetia Volubilis Seed Oil, Butyrospermum Parkii Butter, Tocopherol, Tocopheryl Acetate, Snail Secretion Filtrate, Aroma, Helianthus Annuus Seed Oil.",
    format: "Stick da 4,5 ml",
    storage: COSMETIC_STORAGE,
    usage:
      "Applicare sulle labbra più volte durante la giornata, ogni volta che se ne sente il bisogno.",
  },
];

function ProductCard({
  product,
  onOpen,
  imageAspect = "aspect-square",
}: {
  product: Product;
  onOpen: (product: Product) => void;
  imageAspect?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      className="group w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5"
    >
      <div className={`relative ${imageAspect} w-full overflow-hidden bg-[var(--soft-gray)]`}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 1024px) 45vw, 22vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="border-t border-[var(--border)] bg-[#faf9f5] p-4">
        <p className="font-sans text-sm font-semibold text-[var(--foreground)]">
          {product.name}
        </p>

        <div className="mt-3 flex items-center gap-1.5 font-sans text-[13px] font-semibold text-[var(--green)]">
          <span>Scopri di più</span>

          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </button>
  );
}

function ProductModalContent({ product }: { product: Product }) {
  return (
    <>
      <p className="eyebrow">Dettagli prodotto</p>

      <h3 className="heading-display mt-4 pr-10 text-[2rem] leading-[1.15] text-[var(--green)] sm:text-[2.5rem]">
        {product.name}
      </h3>

      <p className="body-large mt-6">{product.description}</p>

      <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        <div className="py-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--green)]">
            Formato
          </p>

          <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--muted)]">
            {product.format}
          </p>
        </div>

        <div className="py-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--green)]">
            Ingredienti
          </p>

          <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--muted)]">
            {product.ingredients}
          </p>
        </div>

        {product.nutrition && product.nutrition.length > 0 && (
          <div className="py-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--green)]">
              Valori nutrizionali
            </p>

            <p className="mt-2 font-sans text-xs text-[var(--muted)]">
              Per 100 g di prodotto sgocciolato
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border)]">
              <table className="w-full border-collapse font-sans text-sm">
                <tbody>
                  {product.nutrition.map((row) => (
                    <tr
                      key={row.label}
                      className="border-b border-[var(--border)] last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="px-4 py-2.5 text-left font-medium text-[var(--foreground)]"
                      >
                        {row.label}
                      </th>

                      <td className="px-4 py-2.5 text-right font-semibold text-[var(--green)]">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="py-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--green)]">
            Modalità d&apos;uso
          </p>

          <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--muted)]">
            {product.usage}
          </p>
        </div>

        <div className="py-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--green)]">
            Conservazione
          </p>

          <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--muted)]">
            {product.storage}
          </p>
        </div>

        {product.warnings && (
          <div className="py-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--green)]">
              Avvertenze
            </p>

            <p className="mt-2 font-sans text-[15px] leading-relaxed text-[var(--muted)]">
              {product.warnings}
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 pb-2">
        <Button
          href={whatsappLink(
            `Ciao, vorrei ricevere maggiori informazioni su ${product.name}.`
          )}
          className="gap-2 shadow-xl shadow-green-950/10"
        >
          <MessageCircle size={18} />
          Richiedi informazioni
        </Button>
      </div>
    </>
  );
}

function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const contentScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!product) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px] sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Informazioni su ${product.name}`}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseDown={(event) => event.stopPropagation()}
            className="relative h-[90vh] w-full max-w-6xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[#faf9f5] shadow-2xl"
          >
            {/* La X appartiene al modal, non al contenuto scrollabile */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Chiudi"
              className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[#faf9f5]/95 text-[var(--foreground)] shadow-sm transition-colors hover:bg-white sm:right-6 sm:top-6"
            >
              <X size={20} />
            </button>

            {/* MOBILE / TABLET:
                immagine + contenuto fanno parte dello stesso scroll */}
            <div className="h-full overflow-y-auto lg:hidden">
              <div className="relative h-[320px] bg-white sm:h-[420px]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="100vw"
                  className="object-contain p-8 sm:p-12"
                />
              </div>

              <div className="p-6 sm:p-10">
                <ProductModalContent product={product} />
              </div>
            </div>

            {/* DESKTOP:
                immagine ferma a sinistra,
                contenuto scrollabile a destra */}
            <div className="hidden h-full lg:grid lg:grid-cols-[0.9fr_1.1fr]">
              <div
                className="relative h-[90vh] bg-white"
                onWheel={(event) => {
                  if (contentScrollRef.current) {
                    event.preventDefault();
                    contentScrollRef.current.scrollTop += event.deltaY;
                  }
                }}
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="45vw"
                  className="object-contain p-12"
                />
              </div>

              <div
                ref={contentScrollRef}
                className="h-[90vh] overflow-y-auto p-12"
              >
                <ProductModalContent product={product} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ElegantCheck() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-5 w-5 shrink-0 overflow-visible text-[var(--green)] sm:h-7 sm:w-7"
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
  );
}

function CheckItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2.5 sm:gap-4">
      <ElegantCheck />

      <span className="font-sans text-[15px] font-medium text-[var(--foreground)]">
        {text}
      </span>
    </div>
  );
}

function SingleProductSplit({
  id,
  eyebrow,
  title,
  text,
  checklist,
  product,
  reversed,
  onOpenProduct,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  text: string;
  checklist: string[];
  product: Product;
  reversed: boolean;
  onOpenProduct: (product: Product) => void;
}) {
  return (
    <div
      id={id}
      className={`scroll-mt-32 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16 ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <p className="eyebrow">{eyebrow}</p>

        <SplitTitle
          as="h3"
          className="heading-display mt-4 text-[2rem] leading-[1.2] text-[var(--green)] sm:text-[2.4rem] lg:text-[2.6rem]"
        >
          {title}
        </SplitTitle>

        <p className="body-large mt-5">{text}</p>

        <div className="mt-6 flex flex-col gap-3">
          {checklist.map((item) => (
            <CheckItem key={item} text={item} />
          ))}
        </div>

        <div className="mt-8">
          <Button
            href={whatsappLink(
              "Ciao, vorrei ricevere informazioni sui prodotti di Lumache di Campagna."
            )}
            className="gap-2 shadow-xl shadow-green-950/10"
          >
            <MessageCircle size={18} />
            Richiedi informazioni
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto w-full max-w-sm"
      >
        <ProductCard product={product} onOpen={onOpenProduct} />
      </motion.div>
    </div>
  );
}

function ProductSplit({
  id,
  eyebrow,
  title,
  text,
  checklist,
  products,
  reversed,
  onOpenProduct,
  cardImageAspect,
}: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  text: string;
  checklist: string[];
  products: Product[];
  reversed: boolean;
  onOpenProduct: (product: Product) => void;
  cardImageAspect?: string;
}) {
  return (
    <div
      id={id}
      className={`scroll-mt-32 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16 ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="lg:sticky lg:top-48"
      >
        <p className="eyebrow">{eyebrow}</p>

        <SplitTitle
          as="h3"
          className="heading-display mt-4 text-[2rem] leading-[1.2] text-[var(--green)] sm:text-[2.4rem] lg:text-[2.6rem]"
        >
          {title}
        </SplitTitle>

        <p className="body-large mt-5">{text}</p>

        <div className="mt-6 flex flex-col gap-3">
          {checklist.map((item) => (
            <CheckItem key={item} text={item} />
          ))}
        </div>

        <div className="mt-8 hidden lg:block">
          <Button
            href={whatsappLink(
              "Ciao, vorrei ricevere informazioni sui prodotti di Lumache di Campagna."
            )}
            className="gap-2 shadow-xl shadow-green-950/10"
          >
            <MessageCircle size={18} />
            Richiedi informazioni
          </Button>
        </div>
      </motion.div>

      <div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                delay: (i % 2) * 0.08,
                duration: 0.5,
              }}
            >
              <ProductCard
                product={product}
                onOpen={onOpenProduct}
                imageAspect={cardImageAspect}
              />
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex justify-center lg:hidden">
          <Button
            href={whatsappLink(
              "Ciao, vorrei ricevere informazioni sui prodotti di Lumache di Campagna."
            )}
            className="gap-2 shadow-xl shadow-green-950/10"
          >
            <MessageCircle size={18} />
            Richiedi informazioni
          </Button>
        </div>
      </div>
    </div>
  );
}

export function ProductsGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <>
      <section
        id="prodotti"
        className="relative scroll-mt-32 bg-[#faf9f5] py-20 lg:py-28"
      >
        <Container className="relative flex flex-col gap-24 lg:gap-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mb-6 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[var(--green)]" />

              <p className="eyebrow">I nostri prodotti</p>

              <span className="h-px w-12 bg-[var(--green)]" />
            </div>

            <SplitTitle
              as="h2"
              className="heading-display text-[2.25rem] leading-[1.2] text-[var(--green)] sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              Più gusto, più cura,{" "}
              <span className="italic text-[var(--red)]">
                più naturale
              </span>
            </SplitTitle>
          </motion.div>

          <SingleProductSplit
            id="lumache-sfuse"
            eyebrow="Lumache sfuse"
            title={
              <>
                <span className="italic text-[var(--red)]">
                  Materia prima
                </span>
                , pesata al momento
              </>
            }
            text="Per chi preferisce partire dalla lumaca viva o cruda e cucinarla secondo la propria ricetta. Vendute sfuse, pesate al momento, sempre fresche."
            checklist={[
              "Peso personalizzato su richiesta",
              "Selezionate a mano",
              "Sempre fresche del giorno",
            ]}
            product={looseSnail}
            reversed={false}
            onOpenProduct={setSelectedProduct}
          />

          <ProductSplit
            id="lumache-vasetto"
            eyebrow="Lumache in vasetto"
            title={
              <>
                <span className="italic text-[var(--red)]">
                  Pronte da gustare
                </span>
                , direttamente dal vasetto
              </>
            }
            text="Lumache già lavorate e conservate secondo la tradizione, pronte da scaldare e servire. Ogni vasetto racchiude una ricetta diversa, dalla preparazione al naturale alle versioni più saporite."
            checklist={[
              "Ricette diverse per ogni gusto",
              "Pronte in pochi minuti",
              "Nessun conservante aggiunto",
            ]}
            products={jarProducts}
            reversed={true}
            onOpenProduct={setSelectedProduct}
          />

          <ProductSplit
            id="cosmetici-bava"
            eyebrow="Cosmetici alla bava"
            title={
              <>
                <span className="italic text-[var(--red)]">
                  La cura della pelle
                </span>
                , un vasetto alla volta
              </>
            }
            text="Creme e trattamenti naturali alla bava di lumaca, formulati per viso, mani e labbra. Un'unica materia prima attiva, senza passaggi industriali che ne riducano le proprietà."
            checklist={[
              "Bava raccolta con metodo cruelty-free",
              "Formulazioni naturali al 100%",
              "Adatte a tutti i tipi di pelle",
            ]}
            products={creamProducts}
            reversed={false}
            onOpenProduct={setSelectedProduct}
            cardImageAspect="aspect-[4/5]"
          />
        </Container>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}