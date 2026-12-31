import {
  Label,
  Node,
  nodeHeight,
  Panel,
  PANEL_W,
  S1,
  S2,
  S3,
  S4,
  S5,
  Wire,
} from "./parts.tsx";

const ARROW_GAP = 2;
const NODE_X = S3;
const NODE_W = PANEL_W - 2 * S3 - S5;
const NODE_RIGHT = NODE_X + NODE_W;
const FORWARD_X = NODE_X + S4;
const RETURN_X = NODE_RIGHT + S4;
const LABEL_RISE = S5 / 2 + 5;

interface Steps {
  draft: string[];
  publish: string[];
  review: string[];
}

export default function PublishWorkflow({ draft, publish, review }: Steps) {
  const draftY = S5;
  const draftBottom = draftY + nodeHeight(draft);
  const reviewY = draftBottom + S5;
  const reviewBottom = reviewY + nodeHeight(review);
  const publishY = reviewBottom + S5;
  const height = publishY + nodeHeight(publish) + S3;

  const draftMiddle = (draftY + draftBottom) / 2;
  const reviewMiddle = (reviewY + reviewBottom) / 2;

  const sendBack = [
    `M${NODE_RIGHT} ${reviewMiddle}`,
    `H${RETURN_X}`,
    `V${draftMiddle}`,
    `H${NODE_RIGHT + ARROW_GAP}`,
  ].join(" ");

  const description = [
    "Three steps from top to bottom.",
    `Draft: ${draft.join("; ")}.`,
    "An Author sends it to review, which is highlighted.",
    `Review: ${review.join("; ")}.`,
    "An Editor then publishes it or sends it back to draft.",
    `Publish: ${publish.join("; ")}.`,
  ].join(" ");

  return (
    <Panel
      description={description}
      heading="How a page will go live"
      height={height}
      title="The planned publishing workflow"
    >
      <Node lines={draft} title="Draft" w={NODE_W} x={NODE_X} y={draftY} />
      <Wire d={`M${FORWARD_X} ${draftBottom} V${reviewY - ARROW_GAP}`} />
      <Label
        text="An Author sends it"
        x={FORWARD_X + S2}
        y={draftBottom + LABEL_RISE}
      />
      <Wire d={sendBack} />
      <Label
        anchor="end"
        text="An Editor sends it back"
        x={RETURN_X - S1}
        y={draftBottom + LABEL_RISE}
      />
      <Node
        lines={review}
        title="Review"
        tone="focal"
        w={NODE_W}
        x={NODE_X}
        y={reviewY}
      />
      <Wire d={`M${FORWARD_X} ${reviewBottom} V${publishY - ARROW_GAP}`} />
      <Label
        text="An Editor publishes it"
        x={FORWARD_X + S2}
        y={reviewBottom + LABEL_RISE}
      />
      <Node
        lines={publish}
        title="Publish"
        w={NODE_W}
        x={NODE_X}
        y={publishY}
      />
    </Panel>
  );
}
