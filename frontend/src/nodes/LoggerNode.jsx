import BaseNode from "./BaseNode";

const LoggerNode = ({ id, selected }) => (
  <BaseNode
    id={id}
    title="Logger"
    inputs={[{ id: "message" }]}
    selected={selected}
  >
    <div>Logs value to console</div>
  </BaseNode>
);

export default LoggerNode;
