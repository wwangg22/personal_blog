import type { Block, ImageFields, ProjectContent } from "@/components/projects/template/types";

const VLSI = (name: string) => `/data/vlsi/${name}`; // files live in /public/data/vlsi

/** Every figure on this page opens full-size when clicked. */
const figure = (name: string, alt: string, caption: string): ImageFields => ({
  src: VLSI(name),
  alt,
  caption,
  zoom: true,
});

/** Figures that sat side by side (2 columns) on the old page. */
const figures = (...items: ImageFields[]): Block => ({ kind: "images", items });

/** The keyword chips each part of the old page showed under its text. */
const tags = (items: string[]): Block => ({ kind: "text", body: items.join(" · ") });

export const vlsi: ProjectContent = {
  title: "VLSI 8-bit Microprocessor Core",
  summary: (
    <>
      For our VLSI project, we designed a simple <strong>8-bit microprocessor core</strong> end to
      end—schematic → layout → verification. The focus was building physical blocks that tile
      nicely, route cleanly, and pass <strong>DRC/LVS</strong>. This project was build with TSMCN65
      technology.
      <br />
      Full custom layout · DRC / LVS · Datapath + control
    </>
  ),
  hero: {
    kind: "image",
    src: VLSI("final_layout.png"),
    alt: "Final full layout of the 8-bit microprocessor core",
    caption: "Final full layout of the complete 8-bit microprocessor core.",
    zoom: true,
  },
  facts: [
    {
      label: "Modules we built",
      body: (
        <>
          The core is assembled from reusable, layout-first blocks: Latch, Bus Driver, SRAM, Adder,
          Shifter.
        </>
      ),
    },
  ],
  sectionsIntro:
    "Remaining modules (latch, bus driver, mux) coming next—this page is being updated as we add more block deep-dives.",
  sections: [
    {
      title: "Block diagram + instruction set",
      blocks: [
        {
          kind: "text",
          body: "The big picture: modules + data flow, and the opcode-level behavior that drives control.",
        },
        figures(
          figure("block_dia.png", "8-bit microprocessor block diagram", "Block diagram of the full 8-bit core."),
          figure(
            "inst.png",
            "Instruction set and encoding",
            "Instruction set + encoding (used to derive control signals).",
          ),
        ),
      ],
    },
    {
      title: "Floorplanning: legacy blocks and the consequences",
      blocks: [
        {
          kind: "text",
          body: "We started by laying out the adder and shifter first. Those early layouts were much larger and less dense than the blocks we designed later—great for learning, bad for floorplanning. We originally aimed for a clean, compact floorplan, but because the adder + shifter were already committed (and physically huge), we ended up adopting a much uglier floorplan that could actually fit them.",
        },
        tags(["Early layout debt", "Density mismatch", "Real constraints > aesthetic dreams"]),
        figures(
          figure("goal_floorplan.png", "Goal floorplan", "Goal floorplan"),
          figure("actual_floorplan.png", "Actual floorplan", "Actual floorplan"),
        ),
      ],
    },
    {
      title: "SRAM module: extreme density, powered by pure stubbornness",
      blocks: [
        {
          kind: "text",
          body: "The SRAM was the module we had the most fun making. We achieved extreme density after many iterations—and an unhealthy amount of ruler usage to squeeze every spacing down to the minimum that still passes DRC.",
        },
        {
          kind: "text",
          body: "We used a classic 6T bitcell sized for read/write stability. The read path is intentionally simple: precharge bit and bit_bar during clock_low, let the selected cell pull one side down during read, and then read bit_bar with an inverter. The upside is simplicity and area efficiency. The downside is that read speed is capped by how long it takes the cell to discharge a precharged node; many modern SRAMs use sense amplifiers to detect small differentials faster.",
        },
        {
          kind: "text",
          body: "For writes, we drive bit/bit_bar low according to the intended value. A highlight: we fit the read/write logic inside the SRAM bit pitch by heavy diffusion sharing and spacing optimization.",
        },
        tags([
          "6T bitcell",
          "Precharge/discharge read",
          "Inverter sense",
          "Diffusion sharing",
          "Pitch-matched periphery",
        ]),
        figures(
          figure(
            "bit_stack_schematic.png",
            "SRAM read/write logic schematic",
            "Read/write logic schematic for the SRAM bit stack.",
          ),
          figure("m2_m3_m4.png", "SRAM routing across M2/M3/M4", "Routing detail across metal layers (M2/M3/M4)."),
          figure(
            "bit_stack_w_rulers.png",
            "Bit stack with ruler measurements",
            "Bit-stack layout with ruler-driven optimization.",
          ),
          figure(
            "bit_stack_sram_together.png",
            "Bit stack integrated with SRAM",
            "Bit-stack + SRAM integration (pitch alignment + routing sanity).",
          ),
          figure("bit_stack_no_ruler.png", "Bit stack layout without rulers", "Bit-stack layout without rulers."),
          figure("sram_module.png", "Full SRAM module layout", "Full SRAM module layout snapshot."),
          figure(
            "po_od.png",
            "SRAM PO/OD detail",
            "SRAM PO/OD detail (tight diffusion sharing + density tricks).",
          ),
        ),
      ],
    },
    {
      title: "PLA design: decoder built at the end (and it shows in the density)",
      blocks: [
        {
          kind: "text",
          body: "The PLA/control block was created near the end of the project, and it demonstrates how compact our later layouts became. We started from a truth table of control signals derived from the opcodes, used Espresso to simplify the sum-of-products, then implemented an extremely compact AND plane + OR plane. Like the SRAM, diffusion sharing and careful routing were the main weapons.",
        },
        tags(["Truth table → control signals", "Espresso SOP minimization", "AND/OR planes", "Diffusion sharing"]),
        figures(
          figure(
            "pla_po_od.png",
            "PLA PO/OD detail",
            "PLA PO/OD detail (compact diffusion-level implementation).",
          ),
          figure("pla_m1_m2.png", "PLA M1/M2 routing detail", "PLA routing detail (M1/M2)."),
          figure("pla_decoder.png", "PLA decoder layout", "Decoder layout view (AND/OR planes + outputs)."),
          figure(
            "pla_decoder_schematic.png",
            "PLA decoder schematic",
            "Decoder schematic derived from the minimized SOP.",
          ),
        ),
      ],
    },
    {
      title: "Shifter design: the legacy wide-boy",
      blocks: [
        {
          kind: "text",
          body: "This is where the legacy design shows up. We built an 8-bit logical left shifter using 2:1 muxes in a logarithmic structure (3 layers). Each mux is implemented as a pair of transmission gates (one pMOS + one nMOS). Because pass-transistor chains can weaken signals, we added inverter restore stages for depths ≥ 2. We also intentionally made the shifter extremely wide so it could sit directly on top of the adder and respect the (already wide) bit spacing.",
        },
        tags(["Logarithmic mux network", "Transmission-gate mux", "Inverter restoration", "Bit-pitch alignment"]),
        figures(
          figure(
            "shifter_handdrawing_schematic.png",
            "Hand-drawn shifter schematic",
            "Hand sketch of the shifter structure (mux layers / data flow).",
          ),
          figure(
            "shifter_full_layout.png",
            "Full shifter layout",
            "Full shifter layout (intentionally wide to match adder pitch).",
          ),
          figure(
            "shifter_full_schematic.png",
            "Full shifter schematic",
            "Full shifter schematic (mux network + inverter restoration).",
          ),
        ),
      ],
    },
    {
      title: "Adder design: first layout, still stackable",
      blocks: [
        {
          kind: "text",
          body: "The adder was the very first layout we did, and it shows: it’s larger and less dense than our later blocks. Functionally, it’s an 8-bit ripple-carry adder built from eight full adders. Overflow is computed by XOR’ing the final carry-out with the carry-in to the MSB. Even early on, we designed with physical data flow in mind: the full-adder tile is shaped so carry chains stack cleanly, and the carry-in/out routing stays straightforward.",
        },
        tags(["8-bit ripple-carry", "Stackable full-adder tile", "Carry chain routing", "Overflow (Cout ⊕ Cin)"]),
        figures(
          figure(
            "full_adder_dataflow.png",
            "Full adder dataflow",
            "Full-adder dataflow (designed to tile and chain carry cleanly).",
          ),
          figure(
            "full_adder_schematic.png",
            "Full adder schematic",
            "Full-adder schematic used as the repeating bit-slice.",
          ),
          figure(
            "full_adder_full_layout.png",
            "Full adder full layout",
            "Full-adder layout (legacy density, but physically composable).",
          ),
        ),
      ],
    },
  ],
};
