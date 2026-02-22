import BaseNode from "./BaseNode";

const BooleanNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    title="Boolean"
    outputs={[{ id: "value" }]}
    selected={selected}
  >
    <select>
      <option>true</option>
      <option>false</option>
    </select>
  </BaseNode>
);

export default BooleanNode;
