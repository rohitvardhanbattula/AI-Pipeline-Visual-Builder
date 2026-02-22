import BaseNode from "./BaseNode";

const ApiNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    title="API Request"
    inputs={[{ id: "payload" }]}
    outputs={[{ id: "response" }]}
    selected={selected}
  >
    <input placeholder="API URL" />
  </BaseNode>
);

export default ApiNode;
