/* Products cut from the supplier catalogue pages; names follow the captions printed under each picture. */

export type RangeItem = { name: string; subtitle: string; imagePath: string; specs?: Record<string, string> };

export const pumpRange: RangeItem[] = [
  { name: "QB", subtitle: "Peripheral Pump", imagePath: "/products/water-pump/qb-v2.webp" },
  { name: "WZB", subtitle: "Self-Priming Peripheral Pump", imagePath: "/products/water-pump/wzb-v2.webp" },
  { name: "PW", subtitle: "Automatic Self-Priming Peripheral Pump", imagePath: "/products/water-pump/pw-v2.webp" },
  { name: "PW-F", subtitle: "Automatic Self-Priming Peripheral Pump", imagePath: "/products/water-pump/pw-f-v2.webp" },
  { name: "PZ", subtitle: "Automatic Self-Priming Peripheral Pump", imagePath: "/products/water-pump/pz-v2.webp" },
  { name: "CPm", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/cpm-v2.webp" },
  { name: "SHF(m)", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/shf-m-v2.webp" },
  { name: "2SGP(m)", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/2sgp-m-v2.webp" },
  { name: "PUM", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/pum-v2.webp" },
  { name: "SGT", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/sgt-v2.webp" },
  { name: "PXm", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/pxm-v2.webp" },
  { name: "PRm", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/prm-v2.webp" },
  { name: "KSW", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/ksw-v2.webp" },
  { name: "CA", subtitle: "Centrifugal Pump", imagePath: "/products/water-pump/ca-v2.webp" },
  { name: "JET", subtitle: "Self-Priming JET Pump", imagePath: "/products/water-pump/jet-v2.webp" },
  { name: "SGJW", subtitle: "Self-Priming JET Pump", imagePath: "/products/water-pump/sgjw-v2.webp" },
  { name: "JET-G1", subtitle: "Self-Priming JET Pump", imagePath: "/products/water-pump/jet-g1-v2.webp" },
  { name: "PJ750M", subtitle: "Self-Priming JET Pump", imagePath: "/products/water-pump/pj750m-v2.webp" },
  { name: "SGJW-S", subtitle: "Self-Priming JET Pump", imagePath: "/products/water-pump/sgjw-s-v2.webp" },
  { name: "QDX-L", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/qdx-l-v2.webp" },
  { name: "QDX-K3", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/qdx-k3-v2.webp" },
  { name: "QDX-T", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/qdx-t-v2.webp" },
  { name: "QD", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/qd-v2.webp" },
  { name: "Q(D)Y-K2", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/q-d-y-k2-v2.webp" },
  { name: "QY", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/qy-v2.webp" },
  { name: "WVSD", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/wvsd-v2.webp" },
  { name: "WQK", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/wqk-v2.webp" },
  { name: "WQ(D)-L1", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/wq-d-l1-v2.webp" },
  { name: "WQD", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/wqd-v2.webp" },
  { name: "WQ", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/wq-v2.webp" },
  { name: "WQ-QG", subtitle: "Submersible Pump & Sewage Pump", imagePath: "/products/water-pump/wq-qg-v2.webp" },
  { name: "BL/BLT", subtitle: "Stainless Steel Multi-Stage Centrifugal Pump", imagePath: "/products/water-pump/bl-blt-v2.webp" },
  { name: "BW/BWJ", subtitle: "Stainless Steel Multi-Stage Centrifugal Pump", imagePath: "/products/water-pump/bw-bwj-v2.webp" },
  { name: "BWI", subtitle: "Stainless Steel Multi-Stage Centrifugal Pump", imagePath: "/products/water-pump/bwi-v2.webp" },
  { name: "BWE/BLE", subtitle: "Stainless Steel Multi-Stage Centrifugal Pump", imagePath: "/products/water-pump/bwe-ble-v2.webp" },
  { name: "Back Pull-out End Suction Centrifugal Pump", subtitle: "End Suction Centrifugal Pump", imagePath: "/products/water-pump/back-pull-out-end-suction-centrifugal-pump-v2.webp" },
];

export const chainRange: RangeItem[] = [
  { name: "TEX-SUPER Conveyor Chain", subtitle: "Conveyor Chain", imagePath: "/products/roller-chain/tex-super-conveyor-chain-v2.webp" },
  { name: "TEX-SUPER Cranked Link Chain", subtitle: "Cranked Link Chain", imagePath: "/products/roller-chain/tex-super-cranked-link-chain-v2.webp" },
  { name: "DID Roller Chain", subtitle: "Roller Chain, made in Japan", imagePath: "/products/roller-chain/did-roller-chain-v2.webp", specs: {"Origin": "Japan"} },
  { name: "TEX Roller Chain", subtitle: "Roller Chain", imagePath: "/products/roller-chain/tex-roller-chain-v2.webp" },
];

export const conveyorSprocketRange: RangeItem[] = [
  { name: "TEX Conveyor Sprocket", subtitle: "Conveyor Sprocket", imagePath: "/products/conveyor-sprocket/tex-conveyor-sprocket-v2.webp" },
];

export const chainSprocketRange: RangeItem[] = [
  { name: "TEX Transmission Sprocket", subtitle: "Transmission Sprocket", imagePath: "/products/chain-sprocket/tex-transmission-sprocket-v2.webp" },
];

export const nylonRange: RangeItem[] = [
  { name: "NYLOIL Oil Filled Nylon", subtitle: "Oil Filled Nylon", imagePath: "/products/nylon/nyloil-oil-filled-nylon-v2.webp" },
  { name: "NYCAST XHA Bush for Bogie Wheel", subtitle: "Bush for Bogie Wheel", imagePath: "/products/nylon/nycast-xha-bush-for-bogie-wheel-v2.webp" },
  { name: "NYLOIL Desander Cone / Hanger Bearing", subtitle: "Desander Cone / Hanger Bearing", imagePath: "/products/nylon/nyloil-desander-cone-hanger-bearing-v2.webp" },
];

export const couplingRange: RangeItem[] = [
  { name: "Flexible Coupling", subtitle: "Coupling", imagePath: "/products/coupling/flexible-coupling-v2.webp" },
  { name: "Lovejoy Coupling", subtitle: "Coupling", imagePath: "/products/coupling/lovejoy-coupling-hd.webp" },
  { name: "Lovejoy S-Flex Coupling", subtitle: "Coupling", imagePath: "/products/coupling/lovejoy-s-flex-coupling-hd.webp" },
  { name: "Lovejoy Centaflex Coupling", subtitle: "Coupling", imagePath: "/products/coupling/lovejoy-centaflex-coupling-v2.webp" },
  { name: "Guardian Coupling", subtitle: "Coupling", imagePath: "/products/coupling/guardian-coupling-v2.webp" },
  { name: "NM Coupling", subtitle: "Coupling", imagePath: "/products/coupling/nm-coupling-v2.webp" },
  { name: "MH Coupling", subtitle: "Coupling", imagePath: "/products/coupling/mh-coupling-v2.webp" },
  { name: "Miniature Coupling", subtitle: "Coupling", imagePath: "/products/coupling/miniature-coupling-v2.webp" },
  { name: "Powerlock", subtitle: "Coupling", imagePath: "/products/coupling/powerlock-v2.webp" },
  { name: "Universal Joint", subtitle: "Coupling", imagePath: "/products/coupling/universal-joint-hd.webp" },
];

export const gearMotorRange: RangeItem[] = [
  { name: "GS Helical-Worm Geared Motor", subtitle: "GS Series Helical-Worm Geared Motor", imagePath: "/products/gearbox/gs-helical-worm-geared-motor-v2.webp", specs: {"Model": "GS.."} },
  { name: "GSAF Helical-Worm Geared Motor", subtitle: "GS Series Helical-Worm Geared Motor", imagePath: "/products/gearbox/gsaf-helical-worm-geared-motor-v2.webp", specs: {"Model": "GSAF.."} },
  { name: "GSA/T Helical-Worm Geared Motor", subtitle: "GS Series Helical-Worm Geared Motor", imagePath: "/products/gearbox/gsa-t-helical-worm-geared-motor-v2.webp", specs: {"Model": "GSA/T.."} },
  { name: "Helical Inline Geared Motors", subtitle: "Gear Motor", imagePath: "/products/gearbox/helical-inline-geared-motors-v2.webp", specs: {"Performance": "0.12 ~ 160kW", "Torque Range": "10 ~ 26,000 Nm"} },
  { name: "Helical Bevel Geared Motors", subtitle: "Gear Motor", imagePath: "/products/gearbox/helical-bevel-geared-motors-v2.webp", specs: {"Performance": "0.12 ~ 200kW", "Torque Range": "180 ~ 50,000 Nm"} },
  { name: "Parallel Shaft Geared Motors", subtitle: "Gear Motor", imagePath: "/products/gearbox/parallel-shaft-geared-motors-v2.webp", specs: {"Performance": "0.12 ~ 200kW", "Torque Range": "110 ~ 100,000 Nm"} },
  { name: "Helical Gear With IEC Adaptor", subtitle: "Gear Motor", imagePath: "/products/gearbox/helical-gear-with-iec-adaptor-v2.webp" },
  { name: "NMRV Worm Gear", subtitle: "Gear Motor", imagePath: "/products/gearbox/nmrv-worm-gear-v2.webp" },
  { name: "Worm Gear", subtitle: "Gear Motor", imagePath: "/products/gearbox/worm-gear-v2.webp" },
  { name: "Small Gear Motor", subtitle: "Gear Motor", imagePath: "/products/gearbox/small-gear-motor-v2.webp" },
];

export const electricMotorRange: RangeItem[] = [
  { name: "Aluminum Casing IE1/IE2/IE3 Low Voltage Squirrel Cage Induction Motor", subtitle: "Electric Motor", imagePath: "/products/ac-motor/aluminum-casing-ie1-ie2-ie3-low-voltage-squirrel-cage-induction-motor-v2.webp", specs: {"Power": "0.18kW ~ 11kW"} },
  { name: "Cast Iron IE1/IE2/IE3 Low Voltage Squirrel Cage Induction Motor", subtitle: "Electric Motor", imagePath: "/products/ac-motor/cast-iron-ie1-ie2-ie3-low-voltage-squirrel-cage-induction-motor-v2.webp", specs: {"Power": "0.18kW ~ 375kW"} },
  { name: "IE1/IE2/IE3 Low Voltage Flameproof Motor", subtitle: "Electric Motor", imagePath: "/products/ac-motor/ie1-ie2-ie3-low-voltage-flameproof-motor-v2.webp", specs: {"Certification": "IECEx/ATEX Ex d IIB T4"} },
  { name: "Low Voltage Single-Speed / Multi-Speed Smoke Spill Fan Motor", subtitle: "Electric Motor", imagePath: "/products/ac-motor/low-voltage-single-speed-multi-speed-smoke-spill-fan-motor-v2.webp" },
  { name: "Low Voltage DC Brake Motor", subtitle: "Electric Motor", imagePath: "/products/ac-motor/low-voltage-dc-brake-motor-v2.webp", specs: {"Power": "0.37kW ~ 75kW"} },
  { name: "Low Voltage Long Shaft Cooling Tower Fan Motor", subtitle: "Electric Motor", imagePath: "/products/ac-motor/low-voltage-long-shaft-cooling-tower-fan-motor-v2.webp" },
];
