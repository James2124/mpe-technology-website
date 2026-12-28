import { acMotorProducts, electricMotorProducts, nylonProducts } from "./ac-motor-products";
import { agitatorProducts } from "./info/agitator";
import { bearingProducts } from "./info/bearing";
import { beltingProducts } from "./info/belting";
import { chainRangeProducts } from "./info/roller-chain";
import { chainSprocketRangeProducts } from "./info/chain-sprocket";
import { conveyorSprocketRangeProducts } from "./info/conveyor-sprocket";
import { couplingRangeProducts } from "./info/coupling";
import { gearMotorRangeProducts } from "./info/gearbox";
import { pumpRangeProducts } from "./info/water-pump";
import { chainSprocketProducts } from "./info/chain-sprocket";
import { conveyorRollerProducts } from "./info/conveyor-roller";
import { conveyorSprocketProducts } from "./info/conveyor-sprocket";
import { couplingProducts } from "./info/coupling";
import { gearboxProducts } from "./info/gearbox";
import { oilLubricationProducts } from "./info/oil-lubrication";
import { pulleyProducts } from "./info/pulley";
import { rollerChainProducts } from "./info/roller-chain";
import { waterPumpProducts } from "./info/water-pump";
import { blowerFanProducts } from "./info/blower-fan";
import { productSlug } from "./info/types";
import { productCatalogs } from "./product-catalogs";
import type { Product, ProductCatalog } from "../app/lib/types";
import type { CreateProductInput } from "./product-store-types";

/**
 * Changes applied once to catalogs that already exist on the server.
 * A batch adds `products` (skipping slugs that already exist), deletes
 * `removeSlugs`, replaces the gallery photos of the products named in
 * `setGalleries` (slug → photos), and swaps picture paths listed in
 * `replaceImages` (old path → new path) wherever they are used, and sets the
 * downloadable catalogs of the products named in `setCatalogs` (slug → catalogs), and
 * overwrites fields (including the slug) of the products named in `updateProducts` (old slug → fields). Each batch id is recorded after it runs, so administrators
 * can edit or delete products in /manage without the batch undoing it.
 */
export type CatalogSeedBatch = {
  id: string;
  products?: CreateProductInput[];
  removeSlugs?: string[];
  setGalleries?: Record<string, string[]>;
  replaceImages?: Record<string, string>;
  setCatalogs?: Record<string, ProductCatalog[]>;
  updateProducts?: Record<string, Partial<Pick<Product, "slug" | "name" | "subtitle" | "description" | "specs">>>;
};

function galleriesBySlug(products: CreateProductInput[]) {
  return Object.fromEntries(products.map((product) => [productSlug(product.name), product.galleryImages ?? []]));
}

export const catalogSeedBatches: CatalogSeedBatch[] = [
  { id: "2026-11-ac-induction-motors", products: acMotorProducts },
  { id: "2026-11-agitator", products: agitatorProducts },
  { id: "2026-11-bearings", products: bearingProducts },
  { id: "2026-11-belting", products: beltingProducts },
  { id: "2026-11-chain-sprocket", products: chainSprocketProducts },
  { id: "2026-11-conveyor-roller", products: conveyorRollerProducts },
  { id: "2026-11-conveyor-sprocket", products: conveyorSprocketProducts },
  { id: "2026-11-coupling", products: couplingProducts },
  { id: "2026-11-gearbox", products: gearboxProducts },
  { id: "2026-11-oil-lubrication", products: oilLubricationProducts },
  { id: "2026-11-pulley", products: pulleyProducts },
  { id: "2026-11-roller-chain", products: rollerChainProducts },
  { id: "2026-11-water-pump", products: waterPumpProducts },
  { id: "2026-11-blower-fan", products: blowerFanProducts },
  {
    id: "2026-11-remove-old-duplicates",
    removeSlugs: [
      "b5-three-phase-ac-motor",
      "fcl-flexible-pin-bush-coupling",
      "wpx-50-worm-gear-reducer",
      "1610-taper-lock-v-belt-pulley",
    ],
  },
  {
    id: "2026-11-remove-old-v-belt",
    removeSlugs: ["classical-industrial-v-belt"],
  },
  {
    // Gallery photos now show only the model named; previously every model
    // in a group shared the same photos.
    id: "2026-11-per-model-galleries",
    setGalleries: galleriesBySlug([...bearingProducts, ...gearboxProducts, ...pulleyProducts]),
  },
  {
    // Background-free (transparent) versions of pictures that were JPEG photos.
    id: "2026-11-transparent-product-pictures",
    replaceImages: Object.fromEntries(
      [
        "conveyor-roller/20240801_111732",
        "conveyor-sprocket/95e99121-6e03-4897-96da-8bedaecbe568",
        "oil-lubrication/20220509_131258",
        "oil-lubrication/20220902_102019",
        "roller-chain/roller-chain",
      ].map((name) => [`/products/${name}.jpg`, `/products/${name}.webp`]),
    ),
  },
  {
    // Undo the transparent exploded-view diagram (reverted): point the motor galleries back at the original.
    id: "2026-11-revert-motor-diagram",
    replaceImages: { "/ac-motor/motor-exploded-view.webp": "/ac-motor/motor-exploded-view.jpg" },
  },
  {
    // New file names for pictures whose backgrounds were removed in place, so browsers and caches
    // fetch the transparent versions instead of reusing the old white-background copies.
    id: "2026-11-transparent-picture-names",
    replaceImages: Object.fromEntries(
      ["chain-sprocket/chain-sprocket", "gearbox/wpa", "gearbox/wpo", "gearbox/wpx", "pulley/vee-pulley"].map((name) => [
        `/products/${name}.webp`,
        `/products/${name}-transparent.webp`,
      ]),
    ),
  },
  {
    // Catalogs from "MP&E CATALOG" attached to their products.
    id: "2026-11-product-catalogs",
    setCatalogs: productCatalogs,
  },
  {
    // Sharper catalogs with a larger watermark, under new paths so browsers don't reuse the old files.
    id: "2026-11-product-catalogs-hd",
    setCatalogs: productCatalogs,
  },
  {
    // The three-phase B3 motor is foot mounted, not flange mounted; oil lubrication keeps only its first sentence.
    id: "2026-11-b3-foot-and-oil-text",
    updateProducts: {
      "three-phase-b3-flange-mounted": {
        slug: "three-phase-b3-foot-mounted",
        name: "Three phase B3 Foot Mounted",
        specs: acMotorProducts[2].specs,
      },
      "oil-lubrication": { description: oilLubricationProducts[0].description },
    },
  },
  {
    // Uniform A4 catalogs (vector text and tables), under new paths so browsers don't reuse the old files.
    id: "2026-12-product-catalogs-a4",
    setCatalogs: productCatalogs,
  },
  {
    // Catalog titles, so products sharing several catalogs (the 6000/6200/6300 bearings) can tell them apart.
    id: "2026-12-catalog-titles",
    setCatalogs: productCatalogs,
  },
  {
    // New transparent Bando V-belt photo (new path so browsers don't reuse the old file) and the Megadyne photo in the gallery.
    id: "2026-12-belting-photos",
    replaceImages: { "/products/belting/belt-image.webp": "/products/belting/bando-v-belt.webp" },
    setGalleries: galleriesBySlug(beltingProducts),
  },
  {
    // Products cut from the supplier catalogue pages (pumps, couplings, chains, sprockets, geared motors, electric motors, nylon parts).
    id: "2026-12-catalog-range",
    products: [
      ...pumpRangeProducts,
      ...couplingRangeProducts,
      ...chainRangeProducts,
      ...chainSprocketRangeProducts,
      ...conveyorSprocketRangeProducts,
      ...gearMotorRangeProducts,
      ...electricMotorProducts,
      ...nylonProducts,
    ],
  },
  {
    // Sharper manufacturer photos (SHIMGE catalogues, Lovejoy) for catalogue-range products.
    id: "2026-12-catalog-range-hd",
    replaceImages: {
      "/products/water-pump/2sgp-m.webp": "/products/water-pump/2sgp-m-hd.webp",
      "/products/water-pump/ca.webp": "/products/water-pump/ca-hd.webp",
      "/products/water-pump/cpm.webp": "/products/water-pump/cpm-hd.webp",
      "/products/water-pump/jet-g1.webp": "/products/water-pump/jet-g1-hd.webp",
      "/products/water-pump/jet.webp": "/products/water-pump/jet-hd.webp",
      "/products/water-pump/ksw.webp": "/products/water-pump/ksw-hd.webp",
      "/products/coupling/lovejoy-coupling.webp": "/products/coupling/lovejoy-coupling-hd.webp",
      "/products/coupling/lovejoy-s-flex-coupling.webp": "/products/coupling/lovejoy-s-flex-coupling-hd.webp",
      "/products/water-pump/pj750m.webp": "/products/water-pump/pj750m-hd.webp",
      "/products/water-pump/prm.webp": "/products/water-pump/prm-hd.webp",
      "/products/water-pump/pum.webp": "/products/water-pump/pum-hd.webp",
      "/products/water-pump/pw-f.webp": "/products/water-pump/pw-f-hd.webp",
      "/products/water-pump/pw.webp": "/products/water-pump/pw-hd.webp",
      "/products/water-pump/pxm.webp": "/products/water-pump/pxm-hd.webp",
      "/products/water-pump/pz.webp": "/products/water-pump/pz-hd.webp",
      "/products/water-pump/q-d-y-k2.webp": "/products/water-pump/q-d-y-k2-hd.webp",
      "/products/water-pump/qb.webp": "/products/water-pump/qb-hd.webp",
      "/products/water-pump/qd.webp": "/products/water-pump/qd-hd.webp",
      "/products/water-pump/qdx-k3.webp": "/products/water-pump/qdx-k3-hd.webp",
      "/products/water-pump/qdx-l.webp": "/products/water-pump/qdx-l-hd.webp",
      "/products/water-pump/qdx-t.webp": "/products/water-pump/qdx-t-hd.webp",
      "/products/water-pump/qy.webp": "/products/water-pump/qy-hd.webp",
      "/products/water-pump/sgjw-s.webp": "/products/water-pump/sgjw-s-hd.webp",
      "/products/water-pump/sgjw.webp": "/products/water-pump/sgjw-hd.webp",
      "/products/water-pump/sgt.webp": "/products/water-pump/sgt-hd.webp",
      "/products/water-pump/shf-m.webp": "/products/water-pump/shf-m-hd.webp",
      "/products/coupling/universal-joint.webp": "/products/coupling/universal-joint-hd.webp",
      "/products/water-pump/wq-d-l1.webp": "/products/water-pump/wq-d-l1-hd.webp",
      "/products/water-pump/wq-qg.webp": "/products/water-pump/wq-qg-hd.webp",
      "/products/water-pump/wq.webp": "/products/water-pump/wq-hd.webp",
      "/products/water-pump/wqd.webp": "/products/water-pump/wqd-hd.webp",
      "/products/water-pump/wqk.webp": "/products/water-pump/wqk-hd.webp",
      "/products/water-pump/wvsd.webp": "/products/water-pump/wvsd-hd.webp",
      "/products/water-pump/wzb.webp": "/products/water-pump/wzb-hd.webp",
    },
  },  {
    // Larger official photos from SHIMGE's product pages (800px originals).
    id: "2026-12-pump-photos-v2",
    replaceImages: {
      "/products/water-pump/2sgp-m-hd.webp": "/products/water-pump/2sgp-m-v2.webp",
      "/products/water-pump/bl-blt.webp": "/products/water-pump/bl-blt-v2.webp",
      "/products/water-pump/bw-bwj.webp": "/products/water-pump/bw-bwj-v2.webp",
      "/products/water-pump/bwe-ble.webp": "/products/water-pump/bwe-ble-v2.webp",
      "/products/water-pump/bwi.webp": "/products/water-pump/bwi-v2.webp",
      "/products/water-pump/ca-hd.webp": "/products/water-pump/ca-v2.webp",
      "/products/water-pump/cpm-hd.webp": "/products/water-pump/cpm-v2.webp",
      "/products/water-pump/jet-g1-hd.webp": "/products/water-pump/jet-g1-v2.webp",
      "/products/water-pump/jet-hd.webp": "/products/water-pump/jet-v2.webp",
      "/products/water-pump/ksw-hd.webp": "/products/water-pump/ksw-v2.webp",
      "/products/water-pump/pj750m-hd.webp": "/products/water-pump/pj750m-v2.webp",
      "/products/water-pump/prm-hd.webp": "/products/water-pump/prm-v2.webp",
      "/products/water-pump/pum-hd.webp": "/products/water-pump/pum-v2.webp",
      "/products/water-pump/pw-f-hd.webp": "/products/water-pump/pw-f-v2.webp",
      "/products/water-pump/pw-hd.webp": "/products/water-pump/pw-v2.webp",
      "/products/water-pump/pxm-hd.webp": "/products/water-pump/pxm-v2.webp",
      "/products/water-pump/pz-hd.webp": "/products/water-pump/pz-v2.webp",
      "/products/water-pump/q-d-y-k2-hd.webp": "/products/water-pump/q-d-y-k2-v2.webp",
      "/products/water-pump/qb-hd.webp": "/products/water-pump/qb-v2.webp",
      "/products/water-pump/qd-hd.webp": "/products/water-pump/qd-v2.webp",
      "/products/water-pump/qdx-k3-hd.webp": "/products/water-pump/qdx-k3-v2.webp",
      "/products/water-pump/qdx-l-hd.webp": "/products/water-pump/qdx-l-v2.webp",
      "/products/water-pump/qdx-t-hd.webp": "/products/water-pump/qdx-t-v2.webp",
      "/products/water-pump/qy-hd.webp": "/products/water-pump/qy-v2.webp",
      "/products/water-pump/sgjw-s-hd.webp": "/products/water-pump/sgjw-s-v2.webp",
      "/products/water-pump/sgjw-hd.webp": "/products/water-pump/sgjw-v2.webp",
      "/products/water-pump/sgt-hd.webp": "/products/water-pump/sgt-v2.webp",
      "/products/water-pump/shf-m-hd.webp": "/products/water-pump/shf-m-v2.webp",
      "/products/water-pump/wq-d-l1-hd.webp": "/products/water-pump/wq-d-l1-v2.webp",
      "/products/water-pump/wq-qg-hd.webp": "/products/water-pump/wq-qg-v2.webp",
      "/products/water-pump/wq-hd.webp": "/products/water-pump/wq-v2.webp",
      "/products/water-pump/wqd-hd.webp": "/products/water-pump/wqd-v2.webp",
      "/products/water-pump/wqk-hd.webp": "/products/water-pump/wqk-v2.webp",
      "/products/water-pump/wvsd-hd.webp": "/products/water-pump/wvsd-v2.webp",
      "/products/water-pump/wzb-hd.webp": "/products/water-pump/wzb-v2.webp",
    },
  },  {
    // Official Motovario (TECO group) photos for gear motors and electric motors.
    id: "2026-12-motovario-photos",
    replaceImages: {
      "/products/ac-motor/aluminum-casing-ie1-ie2-ie3-low-voltage-squirrel-cage-induction-motor.webp": "/products/ac-motor/aluminum-casing-ie1-ie2-ie3-low-voltage-squirrel-cage-induction-motor-v2.webp",
      "/products/ac-motor/cast-iron-ie1-ie2-ie3-low-voltage-squirrel-cage-induction-motor.webp": "/products/ac-motor/cast-iron-ie1-ie2-ie3-low-voltage-squirrel-cage-induction-motor-v2.webp",
      "/products/gearbox/helical-bevel-geared-motors.webp": "/products/gearbox/helical-bevel-geared-motors-v2.webp",
      "/products/gearbox/helical-gear-with-iec-adaptor.webp": "/products/gearbox/helical-gear-with-iec-adaptor-v2.webp",
      "/products/gearbox/helical-inline-geared-motors.webp": "/products/gearbox/helical-inline-geared-motors-v2.webp",
      "/products/ac-motor/low-voltage-dc-brake-motor.webp": "/products/ac-motor/low-voltage-dc-brake-motor-v2.webp",
      "/products/ac-motor/low-voltage-single-speed-multi-speed-smoke-spill-fan-motor.webp": "/products/ac-motor/low-voltage-single-speed-multi-speed-smoke-spill-fan-motor-v2.webp",
      "/products/gearbox/nmrv-worm-gear.webp": "/products/gearbox/nmrv-worm-gear-v2.webp",
      "/products/gearbox/parallel-shaft-geared-motors.webp": "/products/gearbox/parallel-shaft-geared-motors-v2.webp",
    },
  },  {
    // AI-sharpened (Real-ESRGAN) versions of the products with no official photo online.
    id: "2026-12-sharpened-photos",
    replaceImages: {
      "/products/water-pump/back-pull-out-end-suction-centrifugal-pump.webp": "/products/water-pump/back-pull-out-end-suction-centrifugal-pump-v2.webp",
      "/products/roller-chain/tex-super-conveyor-chain.webp": "/products/roller-chain/tex-super-conveyor-chain-v2.webp",
      "/products/roller-chain/tex-super-cranked-link-chain.webp": "/products/roller-chain/tex-super-cranked-link-chain-v2.webp",
      "/products/roller-chain/did-roller-chain.webp": "/products/roller-chain/did-roller-chain-v2.webp",
      "/products/roller-chain/tex-roller-chain.webp": "/products/roller-chain/tex-roller-chain-v2.webp",
      "/products/conveyor-sprocket/tex-conveyor-sprocket.webp": "/products/conveyor-sprocket/tex-conveyor-sprocket-v2.webp",
      "/products/chain-sprocket/tex-transmission-sprocket.webp": "/products/chain-sprocket/tex-transmission-sprocket-v2.webp",
      "/products/nylon/nyloil-oil-filled-nylon.webp": "/products/nylon/nyloil-oil-filled-nylon-v2.webp",
      "/products/nylon/nycast-xha-bush-for-bogie-wheel.webp": "/products/nylon/nycast-xha-bush-for-bogie-wheel-v2.webp",
      "/products/nylon/nyloil-desander-cone-hanger-bearing.webp": "/products/nylon/nyloil-desander-cone-hanger-bearing-v2.webp",
      "/products/coupling/flexible-coupling.webp": "/products/coupling/flexible-coupling-v2.webp",
      "/products/coupling/lovejoy-centaflex-coupling.webp": "/products/coupling/lovejoy-centaflex-coupling-v2.webp",
      "/products/coupling/guardian-coupling.webp": "/products/coupling/guardian-coupling-v2.webp",
      "/products/coupling/nm-coupling.webp": "/products/coupling/nm-coupling-v2.webp",
      "/products/coupling/mh-coupling.webp": "/products/coupling/mh-coupling-v2.webp",
      "/products/coupling/miniature-coupling.webp": "/products/coupling/miniature-coupling-v2.webp",
      "/products/coupling/powerlock.webp": "/products/coupling/powerlock-v2.webp",
      "/products/gearbox/gs-helical-worm-geared-motor.webp": "/products/gearbox/gs-helical-worm-geared-motor-v2.webp",
      "/products/gearbox/gsaf-helical-worm-geared-motor.webp": "/products/gearbox/gsaf-helical-worm-geared-motor-v2.webp",
      "/products/gearbox/gsa-t-helical-worm-geared-motor.webp": "/products/gearbox/gsa-t-helical-worm-geared-motor-v2.webp",
      "/products/gearbox/worm-gear.webp": "/products/gearbox/worm-gear-v2.webp",
      "/products/gearbox/small-gear-motor.webp": "/products/gearbox/small-gear-motor-v2.webp",
      "/products/ac-motor/ie1-ie2-ie3-low-voltage-flameproof-motor.webp": "/products/ac-motor/ie1-ie2-ie3-low-voltage-flameproof-motor-v2.webp",
      "/products/ac-motor/low-voltage-long-shaft-cooling-tower-fan-motor.webp": "/products/ac-motor/low-voltage-long-shaft-cooling-tower-fan-motor-v2.webp",
    },
  },  {
    // Drop the "GS" prefix from the helical-worm geared motors.
    id: "2026-12-helical-worm-no-gs",
    updateProducts: {
      "gs-helical-worm-geared-motor": { slug: "helical-worm-geared-motor", name: "Helical-Worm Geared Motor", subtitle: "Helical-Worm Geared Motor", specs: { Type: "Helical-Worm Geared Motor" } },
      "gsaf-helical-worm-geared-motor": { slug: "af-helical-worm-geared-motor", name: "AF Helical-Worm Geared Motor", subtitle: "Helical-Worm Geared Motor", specs: { Type: "Helical-Worm Geared Motor", Model: "AF.." } },
      "gsa-t-helical-worm-geared-motor": { slug: "a-t-helical-worm-geared-motor", name: "A/T Helical-Worm Geared Motor", subtitle: "Helical-Worm Geared Motor", specs: { Type: "Helical-Worm Geared Motor", Model: "A/T.." } },
    },
  },  {
    // Sharp manufacturer photos for three couplings (Miki Pulley CENTAFLEX element, Lovejoy nylon-sleeve and beam couplings).
    id: "2026-12-coupling-photos-v3",
    replaceImages: {
      "/products/coupling/guardian-coupling-v2.webp": "/products/coupling/guardian-coupling-v3.webp",
      "/products/coupling/lovejoy-centaflex-coupling-v2.webp": "/products/coupling/lovejoy-centaflex-coupling-v3.webp",
      "/products/coupling/miniature-coupling-v2.webp": "/products/coupling/miniature-coupling-v3.webp",
    },
  },  {
    // Small product photos (under 500px) upscaled with Real-ESRGAN so they stay sharp on product pages.
    id: "2026-12-small-photos-sharp",
    replaceImages: {
      "/products/ac-motor/low-voltage-dc-brake-motor-v2.webp": "/products/ac-motor/low-voltage-dc-brake-motor-v2-sharp.webp",
      "/products/ac-motor/low-voltage-single-speed-multi-speed-smoke-spill-fan-motor-v2.webp": "/products/ac-motor/low-voltage-single-speed-multi-speed-smoke-spill-fan-motor-v2-sharp.webp",
      "/products/bearing/fag-ucf.webp": "/products/bearing/fag-ucf-sharp.webp",
      "/products/bearing/ntn-6000-series.webp": "/products/bearing/ntn-6000-series-sharp.webp",
      "/products/bearing/skf-6000-series.webp": "/products/bearing/skf-6000-series-sharp.webp",
      "/products/bearing/skf-ucf.webp": "/products/bearing/skf-ucf-sharp.webp",
      "/products/bearing/skf-uct.webp": "/products/bearing/skf-uct-sharp.webp",
      "/products/belting/megadyne-v-belt.webp": "/products/belting/megadyne-v-belt-sharp.webp",
      "/products/coupling/chain-coupling.webp": "/products/coupling/chain-coupling-sharp.webp",
      "/products/coupling/fcl-coupling.webp": "/products/coupling/fcl-coupling-sharp.webp",
      "/products/coupling/lovejoy-coupling-hd.webp": "/products/coupling/lovejoy-coupling-hd-sharp.webp",
      "/products/coupling/lovejoy-s-flex-coupling-hd.webp": "/products/coupling/lovejoy-s-flex-coupling-hd-sharp.webp",
      "/products/coupling/tyre-coupling.webp": "/products/coupling/tyre-coupling-sharp.webp",
      "/products/gearbox/nmrv-worm-gear-v2.webp": "/products/gearbox/nmrv-worm-gear-v2-sharp.webp",
      "/products/gearbox/parallel-shaft-geared-motors-v2.webp": "/products/gearbox/parallel-shaft-geared-motors-v2-sharp.webp",
      "/products/gearbox/wpo-transparent.webp": "/products/gearbox/wpo-transparent-sharp.webp",
      "/products/gearbox/wpx-transparent.webp": "/products/gearbox/wpx-transparent-sharp.webp",
      "/products/pulley/vee-pulley-transparent.webp": "/products/pulley/vee-pulley-transparent-sharp.webp",
    },
  },






  {
    // Remove the duplicate Worm Gear product; WPA already represents this type.
    id: "2026-12-remove-duplicate-worm-gear",
    removeSlugs: ["worm-gear"],
  },
];
