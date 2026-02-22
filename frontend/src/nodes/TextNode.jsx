import { useState, useEffect, useRef } from "react";
import BaseNode from "./BaseNode";

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][\w$]*)\s*\}\}/g;

const TextNode = ({ id, selected }) => {
  const [text, setText] = useState("");
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  
  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  };

  
  const extractVariables = (value) => {
    const matches = [...value.matchAll(VARIABLE_REGEX)];
    const uniqueVars = [...new Set(matches.map((m) => m[1]))];

    return uniqueVars.map((v) => ({
      id: "input",
      label: v,
    }));
  };

  
  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    setVariables(extractVariables(value));
  };

  
  useEffect(() => {
    resizeTextarea();
  }, [text]);

  return (
    <BaseNode
      id={id}
      title="Text"
      description="Supports {{ variables }}"
      inputs={[{ id: "input" }]}
      outputs={[{ id: "output" }]}
      width={300}
      selected={selected}
    >
      <textarea
        ref={textareaRef}
        value={text}
        onChange={handleChange}
        placeholder="Type text with {{ variables }}..."
        className="text-node-textarea"
        style={{
          resize: "none",
          overflow: "hidden",
          minHeight: "60px",
        }}
      />
    </BaseNode>
  );
};

export default TextNode;
