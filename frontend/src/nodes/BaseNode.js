import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, title, inputs = [], outputs = [], children, style }) => {
    return (
        <div className="base-node" style={style}>
            {/* Left side inputs */}
            {inputs.map((input, index) => (
                <Handle
                    key={`${id}-in-${input.id}`}
                    type="target"
                    position={Position.Left}
                    id={input.id}
                    style={{ top: `${((index + 1) * 100) / (inputs.length + 1)}%` }}
                />
            ))}

            <div className="base-node-header">
                {title}
            </div>
            
            <div className="base-node-content">
                {children}
            </div>

            {/* Right side outputs */}
            {outputs.map((output, index) => (
                <Handle
                    key={`${id}-out-${output.id}`}
                    type="source"
                    position={Position.Right}
                    id={output.id}
                    style={{ top: `${((index + 1) * 100) / (outputs.length + 1)}%` }}
                />
            ))}
        </div>
    );
};