import type { ProjectContent } from "@/components/projects/template/types";

const YOUTUBE_ID = "ldG13yCEtFQ"; // demo video from the paper
const PDF_PATH = "/data/COMS6698_Final_Report.pdf"; // put the PDF in /public

const INLINE_LINK =
  "font-medium text-[#9a4b28] underline decoration-1 underline-offset-4 hover:decoration-2 dark:text-[#e2a37c]";

export const ihmTactile: ProjectContent = {
  title: "in-hand manipulation w/ raw tactile signals",
  // The page has no summary sentence; the Goal / Approach / Result facts below carry it.
  summary: null,
  hero: {
    kind: "embed",
    src: `https://www.youtube.com/embed/${YOUTUBE_ID}`,
    title: "Project demo video",
  },
  facts: [
    {
      label: "Goal",
      body: (
        <>
          Enable a 12-DOF robotic hand to <em>continuously rotate a 40 mm lug-nut</em> in the real world—
          surviving slips and unexpected pushes—by harnessing its built-in raw tactile sensors.
        </>
      ),
    },
    {
      label: "Approach",
      body: (
        <>
          1) Train a PPO “expert” in Isaac Gym.<br />
          2) Collect ≈45 k real trajectories with RGB-D and 28-channel touch.<br />
          3) Distill that data into a Transformer (BAKU) policy that ingests raw tactile + vision—no tactile
          simulation required.
        </>
      ),
    },
    {
      label: "Result",
      body: (
        <>
          The multimodal policy lasts <strong>≈ 180 s vs 13 s</strong> for the RL expert on the hardest test,
          a ~14× gain—demonstrating that raw tactile feedback dramatically improves robustness and self-recovery.
        </>
      ),
    },
  ],
  sections: [
    {
      title: "Read the Paper",
      open: true,
      blocks: [
        {
          kind: "embed",
          src: `${PDF_PATH}#toolbar=0&navpanes=0&scrollbar=0`,
          title: "COMS 6698 final report PDF",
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
