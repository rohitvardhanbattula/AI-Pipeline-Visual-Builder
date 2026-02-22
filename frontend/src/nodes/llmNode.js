import { BaseNode } from './BaseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode 
      id={id} 
      title="LLM Node" 
      inputs={[{id: 'system'}, {id: 'prompt'}]} 
      outputs={[{id: 'response'}]}
    >
      <div style={{ fontSize: '12px', color: '#64748b' }}>
        This is a language model.
      </div>
    </BaseNode>
  );
};