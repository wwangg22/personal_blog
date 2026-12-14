import type { ProjectContent } from "@/components/projects/template/types";

const MEDIA = "/data/rebot"; // files live in /public/data/rebot

export const rebotArm: ProjectContent = {
  title: "Placing Rice Krispies in a basket with a reBot arm",
  summary: (
    <>
      A robot arm picks up Rice Krispies and places them in a basket. It runs a π0.5 policy that
      I fine-tuned on my own demos. Below are the problems I ran into and how I fixed each one.
    </>
  ),
  hero: {
    kind: "video",
    src: `${MEDIA}/hero.mp4`,
    poster: `${MEDIA}/hero.jpg`,
    autoplay: true,
    caption: (
      <>
        The arm picks up Rice Krispies and places it in the basket. Real time, no human control.
        The bar at the top shows the label the policy is given. Hardware: reBot Arm B601-RS,
        one camera above the table, one camera on the wrist, and one RTX 5080.
      </>
    ),
  },
  facts: [
    {
      label: "Goal",
      body: (
        <>
          Place Rice Krispies in the basket. The other snacks on the table should stay where they
          are.
        </>
      ),
    },
    {
      label: "Approach",
      body: (
        <>
          Record demos by controlling the arm with a Quest controller. Fine-tune π0.5 on the
          demos. Use detectors to decide when to switch from “pick” to “put”, so nobody has to
          press keys.
        </>
      ),
    },
    {
      label: "Result",
      body: (
        <>
          The arm places Rice Krispies in the basket on its own. It succeeded in{" "}
          <strong>98 out of 100 pick and place attempts</strong>. A pick takes about 9 seconds
          and a place about 7. In the run below it places 3 out of 3 in 82 seconds and leaves
          the other snacks alone.
        </>
      ),
    },
  ],
  sectionsTitle: "Problems and fixes",
  sectionsIntro: "These are the four main problems, in the order they came up.",
  sections: [
    {
      title: "Small policies kept failing in new ways",
      blocks: [
        {
          kind: "text",
          label: "Problem",
          body: (
            <>
              I first trained small policies from scratch: a flow-matching transformer and a
              Diffusion Policy. Each one failed on the real arm. I collected DAgger data to fix
              the failure and trained again. Then a new failure showed up. This happened again
              and again:
            </>
          ),
        },
        {
          kind: "list",
          items: [
            "It moved to the object but missed the grasp.",
            "It reached the object but never closed the gripper.",
            "It stopped a few centimetres next to the object and stayed there.",
            "It sometimes worked better or worse depending on how cluttered the workspace was.",
            "It was stronger on some sides of the table than others, mostly because the training data was skewed toward those sides.",
          ],
        },
        {
          kind: "text",
          body: (
            <>
              After 25 versions of the flow-matching policy, none could finish the task on the
              real arm reliably. It could do it once or twice, but not every time.
            </>
          ),
        },
        {
          kind: "text",
          label: "Fix",
          body: (
            <>
              I stopped training small policies. I took the dataset I already had, including all
              the DAgger data, and fine-tuned π0.5 on it. π0.5 is a large pretrained robot model.
              I did not collect anything new for this. It worked on the first try, even with a
              cluttered workspace.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              For the Rice Krispies task I then recorded 65 new demos over four days, with five
              objects on the table, and cut them into 1,020 short clips. Each clip has a text
              label, like “pick up the rice krispies treat”. There are 12 labels in total. I
              fine-tuned π0.5 on these the same way. On demos it had never seen, the model&apos;s
              actions were close to mine (0.062 rad average error; doing nothing scores 0.087),
              and it never closed the gripper at the wrong time (0 of 56 checks).
            </>
          ),
        },
      ],
    },
    {
      title: "The policy ignored the text label",
      blocks: [
        {
          kind: "text",
          label: "Problem",
          body: (
            <>
              π0.5 takes a text label that says what to do. After fine-tuning, the model moved
              well but ignored the label. Even if I told it “pick up the granola bar”, it would
              pick up whatever was in front of it. The likely reason: in my demos, the camera
              image was enough to guess which object came next, so the model learned to look at
              the image and skip the label.
            </>
          ),
        },
        {
          kind: "text",
          label: "Fix",
          body: (
            <>
              I recorded extra demos where the label is the only way to know what to do. I start
              reaching for one object, stop, and pick up a different one. The image looks almost
              the same before and after the switch, but the label is different, so the model has
              to read the label. I recorded 68 of these switches and trained again.
            </>
          ),
        },
        {
          kind: "video",
          src: `${MEDIA}/switch.mp4`,
          poster: `${MEDIA}/switch.jpg`,
          caption: (
            <>
              One of these demos, with its label shown at the top. The arm reaches for the
              granola bar, stops, and picks up the Rice Krispies instead. The label changes at
              the moment the arm changes direction. Left: camera above the table. Right: wrist
              camera.
            </>
          ),
        },
        {
          kind: "text",
          label: "Result",
          body: (
            <>
              I ran two tests. In both, I change the label and check how much the arm&apos;s
              planned motion changes. 1× means the label has no effect.
            </>
          ),
        },
        {
          kind: "table",
          head: ["Test", "Before the extra demos", "After the extra demos"],
          rows: [
            [
              "1. The 65 switches in the training data",
              "1.4×",
              <>
                5.8×. The arm <strong>followed the new label at 65 out of 65 switches</strong>.
              </>,
            ],
            [
              "2. Demos the model has never seen. The arm is reaching for one object, and partway through I change the label to a different object.",
              "1.6–2.3×",
              "2.3–3.5×. The arm reacts to the label and turns away from the object it was reaching for.",
            ],
          ],
        },
        {
          kind: "text",
          body: (
            <>
              So a difference is seen in both tests. In test 2 the arm does not get to the new
              object within the 2 seconds I measured. That is a harder thing to ask, because the
              arm has to stop, find the other object, and go to it.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              Because of this, I give the policy one label at a time and let it finish. I do not
              change the label in the middle of a move.
            </>
          ),
        },
      ],
    },
    {
      title: "During rollout, I could not tell which step the arm was on or if it was done",
      blocks: [
        {
          kind: "text",
          label: "Problem",
          body: (
            <>
              The policy does one step per label, and it does not say when it is finished. At
              first I sat at a keyboard and pressed 1 for “pick up the rice krispies treat” and 2
              for “put the rice krispies treat on the black box”. A timer switched to “put” 1.95
              seconds after the gripper started to close. Nothing checked if the arm really held
              the Rice Krispies, or if it ended up in the basket.
            </>
          ),
        },
        {
          kind: "text",
          label: "Fix",
          body: (
            <>
              I wrote a small program that does this job instead of me. It keeps track of the
              current step (pick, put, go home, wait) and uses three signals to decide when to
              move on: an object detector that looks at the table and the basket, the gripper
              position, and a detector that tells when a motion has ended. This program later
              became its own project, NERV.
            </>
          ),
        },
        {
          kind: "text",
          body: (
            <>
              The loop works like this. Wait at the home position until the detector sees Rice
              Krispies three times within 1.2 seconds. Send “pick”. When the gripper has closed
              on it, send “put”. Then go home and wait for the next one. The policy also has an
              “idle” label, but it did not work well, so waiting is just a normal move to the
              home position. Running the detectors on the same GPU slowed the policy a little,
              from 93 ms to 111 ms per prediction. That is still under the 200 ms limit.
            </>
          ),
        },
        {
          kind: "video",
          src: `${MEDIA}/loop.mp4`,
          poster: `${MEDIA}/loop.jpg`,
          caption: (
            <>
              The loop on the real arm, at 3× speed. Three Rice Krispies placed in the basket in
              82 seconds. Each one takes about 9 s to pick, 7 s to put, and 4 s to go home. The
              bar at the top shows the label the program sends to the policy. “No label” means
              the arm is going home or waiting, without the policy. The Goldfish bag and granola
              bars stay on the table.
            </>
          ),
        },
      ],
    },
    {
      title: "The detector could not find the Rice Krispies",
      blocks: [
        {
          kind: "text",
          label: "Problem",
          body: (
            <>
              The loop needs to know one thing: is there Rice Krispies on the table? I used
              OWLv2, a detector that finds objects from a text description. It did not work well.
              On test days it found only 69% of them, and in 7.8% of frames it mistook a Clif bar
              for one. When the Rice Krispies lay at an angle, it found it in 0 of 90 frames.
              Grounding DINO found almost none.
            </>
          ),
        },
        {
          kind: "text",
          label: "Fix",
          body: (
            <>
              I kept OWLv2 to suggest boxes and added a second check. Each box is compared with
              968 labelled example boxes from my own recordings. It only counts if it looks like
              the Rice Krispies examples. A few examples (6 per object) did not help much. About
              100 per object did.
            </>
          ),
        },
        {
          kind: "image",
          src: `${MEDIA}/detector.jpg`,
          alt: "Camera view of the table with detection boxes: the Rice Krispies in green, rejected snacks in red and the basket in blue",
          caption: (
            <>
              Detections from a real run. Green: counted as Rice Krispies. Red: suggested by OWLv2
              but rejected by the second check. Blue: the basket.
            </>
          ),
        },
        {
          kind: "table",
          head: [
            "Detector",
            "Rice Krispies found (test days)",
            "Clif bar mistaken for Rice Krispies",
            "Found when lying at an angle",
          ],
          rows: [
            ["Text only", "69%", "7.8% of frames", "0% (0 of 90 frames)"],
            ["With examples, strict setting", "58%", "0%", "72–74%"],
            ["With examples, the setting I used", "86%", "5.3% of frames", "91%"],
          ],
        },
        {
          kind: "text",
          body: (
            <>
              No setting found everything and also never confused the Clif bar. I used the
              setting that finds more, and kept the Clif bar off the table.
            </>
          ),
        },
      ],
    },
  ],
};
