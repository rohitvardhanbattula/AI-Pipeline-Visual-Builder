import BaseNode from "./BaseNode";

const OutputNode = ({ id, selected }) => {
  return (
    <BaseNode
      id={id}
      title="Output"
      inputs={[{ id: "input" }]}
      selected={selected}
    >
      <div>Final Output</div>
    </BaseNode>
  );
};

export default OutputNode;
