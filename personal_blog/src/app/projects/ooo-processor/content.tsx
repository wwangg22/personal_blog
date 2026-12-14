import type { Block, ProjectContent } from "@/components/projects/template/types";

// PDF in /public/data
const PDF_PATH = "/data/CSEE_4824_Final_Report.pdf";

// Charts live in /public/data/ooo
const BUCKET = "/data/ooo";

const INLINE_LINK =
  "font-medium text-[#9a4b28] underline decoration-1 underline-offset-4 hover:decoration-2 dark:text-[#e2a37c]";

// —— baseline-only charts —————————————————————————
const baselineCharts = [
  { src: `${BUCKET}/cpi.png`, alt: "CPI per program (baseline)" },
  { src: `${BUCKET}/rob_util.png`, alt: "ROB utilisation (baseline)" },
  { src: `${BUCKET}/lsq_util.png`, alt: "LSQ utilisation (baseline)" },
  { src: `${BUCKET}/dc_util.png`, alt: "D-Cache utilisation (baseline)" },
  { src: `${BUCKET}/hit_rate.png`, alt: "Cache hit-rate (baseline)" },
  { src: `${BUCKET}/miss_rate.png`, alt: "Cache miss-rate (baseline)" },
];

// —— baseline vs mult-pipelined comparison charts ——
const compareCharts = [
  { src: `${BUCKET}/compare_baseline_vs_mult_pipelined_cpi.png`, alt: "Baseline vs. pipelined: CPI" },
  // “d$_util” needs %24 for the dollar sign
  { src: `${BUCKET}/compare_baseline_vs_mult_pipelined_d%24_util.png`, alt: "Baseline vs. pipelined: D$ utilisation" },
  { src: `${BUCKET}/compare_baseline_vs_mult_pipelined_dc_util.png`, alt: "Baseline vs. pipelined: D-Cache utilisation" },
  { src: `${BUCKET}/compare_baseline_vs_mult_pipelined_lsq_util.png`, alt: "Baseline vs. pipelined: LSQ utilisation" },
  { src: `${BUCKET}/compare_baseline_vs_mult_pipelined_rob_util.png`, alt: "Baseline vs. pipelined: ROB utilisation" },
  { src: `${BUCKET}/compare_baseline_vs_mult_pipelined_hit_rate.png`, alt: "Baseline vs. pipelined: cache hit-rate" },
  { src: `${BUCKET}/compare_baseline_vs_mult_pipelined_miss_rate.png`, alt: "Baseline vs. pipelined: cache miss-rate" },
];

/** The charts sat in a 3-column grid on the old page. */
const zoomCharts = (charts: { src: string; alt: string }[]): Block[] => [
  { kind: "images", columns: 3, items: charts.map(({ src, alt }) => ({ src, alt, zoom: true })) },
];

export const oooProcessor: ProjectContent = {
  title: "P6-Style Out-of-Order RISC-V Processor",
  summary: (
    <>
      <strong>Six-stage pipeline</strong> (IF → ID → IS → EX → CP → RT) with single-issue,
      out-of-order execution inspired by Intel’s P6 core.
    </>
  ),
  sections: [
    {
      title: "Design Highlights",
      blocks: [
        {
          kind: "list",
          items: [
            <>
              <strong>Register renaming</strong> via a 32-entry Map Table and a 32-entry ROB
              to remove WAR/WAW hazards and support precise exceptions.
            </>,
            <>
              <strong>Unified 8-entry LSQ</strong> enables speculative loads and enforces
              memory ordering; ties into a direct-mapped, write-back, non-blocking D-cache.
            </>,
            <>
              <strong>Multiple functional units</strong>—dual ALUs for branches/arithmetic
              plus an 8-stage pipelined multiplier; arbitration favours multiplier results.
            </>,
            <>
              <strong>Misprediction recovery</strong> handled in the Retire stage; BTB/RAS
              predictor is future work, but full pipeline-flush logic is already in place.
            </>,
          ],
        },
      ],
    },
    {
      title: "Performance Snapshot",
      open: true,
      blocks: [
        {
          kind: "text",
          body: (
            <>
              On the single-FU core we measured an <strong>average CPI of 10.3</strong> across
              30+ assembly tests (best 3.8, worst 30). Enabling the pipelined multiplier
              shifts the average CPI to <strong>10.6</strong>—some programs speed up, others
              slow down due to extra LSQ/ROB pressure.
            </>
          ),
        },
      ],
    },
    {
      title: "Baseline Core Metrics",
      open: true,
      blocks: zoomCharts(baselineCharts),
    },
    {
      title: "Baseline vs. Multiplier-Pipelined Core",
      open: true,
      blocks: zoomCharts(compareCharts),
    },
    {
      title: "Read the Full Paper",
      blocks: [
        {
          kind: "embed",
          src: `${PDF_PATH}#toolbar=0&navpanes=0&scrollbar=0`,
          title: "CSEE 4824 Final Report PDF",
          ratio: "document",
          caption: (
            <>
              Trouble viewing?{" "}
              <a href={PDF_PATH} target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>
                Download the PDF
              </a>
            </>
          ),
        },
      ],
    },
  ],
};
