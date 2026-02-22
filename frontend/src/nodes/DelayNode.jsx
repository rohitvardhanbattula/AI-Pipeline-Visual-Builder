import BaseNode from "./BaseNode";

const DelayNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    title="Delay"
    inputs={[{ id: "input" }]}
    outputs={[{ id: "output" }]}
    selected={selected}
  >
    <input placeholder="Delay (ms)" />
  </BaseNode>
);

export default DelayNode;
