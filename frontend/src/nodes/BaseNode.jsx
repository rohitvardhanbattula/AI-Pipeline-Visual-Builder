import { Handle, Position } from "reactflow";
import "./nodeStyles.css";

const BaseNode = ({
  id,
  title,
  description,
  inputs = [],
  outputs = [],
  width = 240,
  selected = false,
  children,
}) => {
  return (
    <div
      className={`base-node ${selected ? "selected" : ""}`}
      style={{
        width,
        position: "relative",
      }}
    >
      
      <div className="node-header">
        <div className="node-title">{title}</div>
        {description && <div className="node-description">{description}</div>}
      </div>

      
      <div className="node-body">{children}</div>

      
      {inputs.map((input, index) => (
        <Handle
          key={`input-${index}`}
          id={input.id}
          type="target"
          position={Position.Left}
          style={{
            top: 60 + index * 28,
            width: 12,
            height: 12,
            background: "#6366f1",
            border: "2px solid white",
            zIndex: 10,
          }}
        />
      ))}

      
      {outputs.map((output, index) => (
        <Handle
          key={`output-${index}`}
          id={output.id}
          type="source"
          position={Position.Right}
          style={{
            top: 60 + index * 28,
            width: 12,
            height: 12,
            background: "#22c55e",
            border: "2px solid white",
            zIndex: 10,
          }}
        />
      ))}
    </div>
  );
};

export default BaseNode;
