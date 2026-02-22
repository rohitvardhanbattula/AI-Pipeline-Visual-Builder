import BaseNode from "./BaseNode";

const InputNode = ({ id, selected }) => {
  return (
    <BaseNode
      id={id}
      title="Input"
      outputs={[{ id: "input" }]}
      selected={selected}
    >
      <input placeholder="Enter input" />
    </BaseNode>
  );
};

export default InputNode;
