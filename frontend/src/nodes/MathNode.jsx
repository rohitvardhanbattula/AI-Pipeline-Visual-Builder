import BaseNode from "./BaseNode";

const MathNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    title="Math"
    inputs={[{ id: "a" }, { id: "b" }]}
    outputs={[{ id: "result" }]}
    selected={selected}
  >
    <select>
      <option>Add</option>
      <option>Subtract</option>
    </select>
  </BaseNode>
);

export default MathNode;
