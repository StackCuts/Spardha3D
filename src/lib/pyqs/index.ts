import type { PyqPaper } from "@/lib/pyqs/types";
import { MPSC_2022_GROUPC_PRELIMS } from "@/lib/pyqs/papers/mpsc-2022-groupc-prelims";
import { MPSC_2023_COMBINE_PRELIMS } from "@/lib/pyqs/papers/mpsc-2023-combine-prelims";
import { MPSC_2024_SAMPLE } from "@/lib/pyqs/papers/mpsc-2024-sample";
import { POLICE_2024_SAMPLE } from "@/lib/pyqs/papers/police-2024-sample";
import { POLICE_2026_AKOLA } from "@/lib/pyqs/papers/police-2026-akola";
import { POLICE_2026_AMRAVATI } from "@/lib/pyqs/papers/police-2026-amravati";
import { POLICE_2026_NAVIMUMBAI } from "@/lib/pyqs/papers/police-2026-navimumbai";
import { POLICE_2026_PUNE } from "@/lib/pyqs/papers/police-2026-pune";
import { POLICE_2026_THANE } from "@/lib/pyqs/papers/police-2026-thane";
import { TALATHI_2023_AUG17_S1 } from "@/lib/pyqs/papers/talathi-2023-aug17-s1";
import { TALATHI_2023_AUG17_S2 } from "@/lib/pyqs/papers/talathi-2023-aug17-s2";
import { TALATHI_2023_AUG17_S3 } from "@/lib/pyqs/papers/talathi-2023-aug17-s3";

export const LIVE_PYQ_PAPERS: PyqPaper[] = [
  POLICE_2026_PUNE,
  POLICE_2026_AKOLA,
  POLICE_2026_AMRAVATI,
  POLICE_2026_THANE,
  POLICE_2026_NAVIMUMBAI,
  TALATHI_2023_AUG17_S1,
  TALATHI_2023_AUG17_S2,
  TALATHI_2023_AUG17_S3,
  MPSC_2023_COMBINE_PRELIMS,
  MPSC_2022_GROUPC_PRELIMS,
  POLICE_2024_SAMPLE,
  MPSC_2024_SAMPLE,
];

export function getPyqPaperById(id: string): PyqPaper | undefined {
  return LIVE_PYQ_PAPERS.find((p) => p.id === id);
}

export {
  LIVE_PYQ_PAPER_IDS,
  PYQ_SCORE_META,
  SPARDHA_PYQ_VAULT,
  SSC_PYQ_VAULT,
} from "@/lib/pyqs/vault";
export type { PyqPaperScoreMeta, PyqSectionScoreMeta } from "@/lib/pyqs/vault";
