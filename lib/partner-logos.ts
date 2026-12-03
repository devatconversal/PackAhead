/**
 * Partner logos in three single-colour variants (from the 2026/11/30 final
 * design). Files live in /public/partners/<variant>/<slug>.png.
 *
 * - white: on the dark hero (moving logo band)
 * - grey:  the logo wall on the homepage
 * - navy:  the partner cards on /partners (dark blue of the header)
 *
 * Each variant has its own display size in px, as set in the design, so the
 * logos look optically balanced next to each other.
 */

export type LogoVariant = "white" | "grey" | "navy";
type Size = { w: number; h: number };

export type PartnerLogo = {
  slug: string;
  name: string;
  sizes: Record<LogoVariant, Size>;
};

export const PARTNER_LOGOS: PartnerLogo[] = [
  { slug: "vtt", name: "VTT Technical Research Centre of Finland", sizes: { white: { w: 76, h: 33 }, grey: { w: 89, h: 39 }, navy: { w: 157, h: 69 } } },
  { slug: "metsa", name: "Metsä", sizes: { white: { w: 96, h: 36 }, grey: { w: 112, h: 42 }, navy: { w: 144, h: 54 } } },
  { slug: "biomatter", name: "Biomatter", sizes: { white: { w: 158, h: 24 }, grey: { w: 150, h: 23 }, navy: { w: 210, h: 32 } } },
  { slug: "ugent", name: "Ghent University", sizes: { white: { w: 53, h: 46 }, grey: { w: 73, h: 64 }, navy: { w: 80, h: 70 } } },
  { slug: "gugc", name: "Ghent University Global Campus", sizes: { white: { w: 83, h: 46 }, grey: { w: 97, h: 54 }, navy: { w: 124, h: 69 } } },
  { slug: "novasign", name: "Novasign", sizes: { white: { w: 134, h: 28 }, grey: { w: 150, h: 32 }, navy: { w: 202, h: 43 } } },
  { slug: "biosphere", name: "Biosphere", sizes: { white: { w: 112, h: 34 }, grey: { w: 131, h: 40 }, navy: { w: 168, h: 51 } } },
  { slug: "itene", name: "ITENE", sizes: { white: { w: 46, h: 46 }, grey: { w: 58, h: 58 }, navy: { w: 70, h: 70 } } },
  { slug: "spi", name: "SPI", sizes: { white: { w: 104, h: 46 }, grey: { w: 122, h: 53 }, navy: { w: 157, h: 69 } } },
  { slug: "pack4food", name: "Pack4Food", sizes: { white: { w: 98, h: 33 }, grey: { w: 115, h: 38 }, navy: { w: 147, h: 49 } } },
  { slug: "segers-balcaen", name: "Segers & Balcaen", sizes: { white: { w: 160, h: 20 }, grey: { w: 150, h: 19 }, navy: { w: 210, h: 26 } } },
  { slug: "miscancell", name: "Miscancell", sizes: { white: { w: 112, h: 38 }, grey: { w: 131, h: 44 }, navy: { w: 168, h: 56 } } },
  { slug: "yaghma", name: "Yaghma", sizes: { white: { w: 130, h: 23 }, grey: { w: 150, h: 26 }, navy: { w: 195, h: 34 } } },
];

export const logoSrc = (slug: string, variant: LogoVariant) => `/partners/${variant}/${slug}.png`;

export const logoBySlug = (slug: string) => PARTNER_LOGOS.find((l) => l.slug === slug);
