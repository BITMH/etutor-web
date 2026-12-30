import { DIAGRAMS_B1_B3 } from "./diagrams/diagrams-b1-b3.js";
import { DIAGRAMS_B4_B6 } from "./diagrams/diagrams-b4-b6.js";
import { DIAGRAMS_B7_B10 } from "./diagrams/diagrams-b7-b10.js";
import { DIAGRAMS_T5_B1_B4 } from "./diagrams/diagrams-t5-b1-b4.js";
import { DIAGRAMS_T5_B5_B8 } from "./diagrams/diagrams-t5-b5-b8.js";
import { DIAGRAMS_AM_T4_B1_B5 } from "./diagrams/diagrams-am-t4-b1-b5.js";
import { DIAGRAMS_AM_T4_B6_B10 } from "./diagrams/diagrams-am-t4-b6-b10.js";
import { DIAGRAMS_AM_T5_B1_B4 } from "./diagrams/diagrams-am-t5-b1-b4.js";
import { DIAGRAMS_AM_T5_B5_B8 } from "./diagrams/diagrams-am-t5-b5-b8.js";
import { DIAGRAMS_M1_B1_B3 } from "./diagrams/diagrams-m1-b1-b3.js";
import { DIAGRAMS_M1_B4_B6 } from "./diagrams/diagrams-m1-b4-b6.js";
import { DIAGRAMS_M1_B7_B9 } from "./diagrams/diagrams-m1-b7-b9.js";
import { DIAGRAMS_M1_B10_B11 } from "./diagrams/diagrams-m1-b10-b11.js";
import { DIAGRAMS_M1_B12_B13 } from "./diagrams/diagrams-m1-b12-b13.js";
import { DIAGRAMS_M2_B1_B3 } from "./diagrams/diagrams-m2-b1-b3.js";
import { DIAGRAMS_M2_B4_B6 } from "./diagrams/diagrams-m2-b4-b6.js";
import { DIAGRAMS_M2_B7_B9 } from "./diagrams/diagrams-m2-b7-b9.js";
import { DIAGRAMS_M2_B10_B11 } from "./diagrams/diagrams-m2-b10-b11.js";
import { DIAGRAMS_M2_B12_B13 } from "./diagrams/diagrams-m2-b12-b13.js";
import { DIAGRAMS_M3_B1_B3 } from "./diagrams/diagrams-m3-b1-b3.js";
import { DIAGRAMS_M3_B4_B6 } from "./diagrams/diagrams-m3-b4-b6.js";
import { DIAGRAMS_M3_B7_B9 } from "./diagrams/diagrams-m3-b7-b9.js";
import { DIAGRAMS_SAINS } from "./diagrams/sains/index.js";
import { DIAGRAMS_FIZIK } from "./diagrams/fizik/index.js";
import { DIAGRAMS_KIMIA } from "./diagrams/kimia/index.js";

const DIAGRAM_MAP = {
  ...DIAGRAMS_B1_B3,
  ...DIAGRAMS_B4_B6,
  ...DIAGRAMS_B7_B10,
  ...DIAGRAMS_T5_B1_B4,
  ...DIAGRAMS_T5_B5_B8,
  ...DIAGRAMS_AM_T4_B1_B5,
  ...DIAGRAMS_AM_T4_B6_B10,
  ...DIAGRAMS_AM_T5_B1_B4,
  ...DIAGRAMS_AM_T5_B5_B8,
  ...DIAGRAMS_M1_B1_B3,
  ...DIAGRAMS_M1_B4_B6,
  ...DIAGRAMS_M1_B7_B9,
  ...DIAGRAMS_M1_B10_B11,
  ...DIAGRAMS_M1_B12_B13,
  ...DIAGRAMS_M2_B1_B3,
  ...DIAGRAMS_M2_B4_B6,
  ...DIAGRAMS_M2_B7_B9,
  ...DIAGRAMS_M2_B10_B11,
  ...DIAGRAMS_M2_B12_B13,
  ...DIAGRAMS_M3_B1_B3,
  ...DIAGRAMS_M3_B4_B6,
  ...DIAGRAMS_M3_B7_B9,
  ...DIAGRAMS_SAINS,
  ...DIAGRAMS_FIZIK,
  ...DIAGRAMS_KIMIA
};

export const VALID_DIAGRAM_TYPES = Object.keys(DIAGRAM_MAP);

export function renderBoardDiagram(diagramType) {
  const fn = DIAGRAM_MAP[diagramType] || DIAGRAM_MAP["parabola-shape"];
  return fn();
}
