import type { ProductCatalog } from "../app/lib/types";

/* Catalogs from "MP&E CATALOG", by product slug. Every catalog is an A4 PDF with a faint MP&E logo watermark.
   The single-sheet catalogs were rebuilt with vector text and tables (photos and drawings kept from the originals). */

const c = (name: string, title: string): ProductCatalog => ({
  pdfPath: `/catalogs/a4/${name}.pdf`,
  coverImagePath: `/catalogs/a4/${name}-cover.webp`,
  title,
});

const bearing6000 = [c("deep-groove-ball-bearing-6000", "Deep Groove Ball Bearing 6000 Series"), c("deep-groove-ball-bearing-6200", "Deep Groove Ball Bearing 6200 Series"), c("deep-groove-ball-bearing-6300", "Deep Groove Ball Bearing 6300 Series")];
const tecoMotor = [c("teco-aesv2s-aesv3s-2017", "TECO AESV2S / AESV3S Motors")];
const wpxWpo = [c("wpx-wpo", "Worm Gear Speed Reducer WPX & WPO")];

export const productCatalogs: Record<string, ProductCatalog[]> = {
  agitator: [c("superc-agitator", "SuperC Agitator")],
  "three-phase-b3-foot-mounted": tecoMotor,
  "three-phase-b5-flange-mounted": tecoMotor,
  "fag-6000-series": bearing6000,
  "ntn-6000-series": bearing6000,
  "skf-6000-series": bearing6000,
  "chain-coupling": [c("chain-coupling", "KC Chain Coupling")],
  "fcl-coupling": [c("fcl-flexible-coupling", "FCL Flexible Coupling"), c("fcl-coupling-bolt-nut", "FCL Coupling Bolt & Nut"), c("fcl-coupling-rubber-bush", "FCL Coupling Rubber Bush")],
  "hrc-coupling": [c("hrc-coupling", "HRC Coupling")],
  "jaw-coupling": [c("jaw-coupling", "Jaw Coupling")],
  "tyre-coupling": [c("tyre-coupling", "Tyre Coupling")],
  wpa: [c("wpa", "Worm Gear Speed Reducer WPA")],
  wpx: wpxWpo,
  wpo: wpxWpo,
};
