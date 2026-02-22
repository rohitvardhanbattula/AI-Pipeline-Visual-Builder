import BaseNode from "./BaseNode";

const LLMNode = ({ id, selected }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      inputs={[{ id: "prompt" }]}
      outputs={[{ id: "response" }]}
      selected={selected}
    >
      <select>
        <option>GPT-4</option>
        <option>Claude</option>
        <option>Gemini</option>
      </select>
    </BaseNode>
  );
};

export default LLMNode;
