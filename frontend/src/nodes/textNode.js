import { useState, useRef, useEffect } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textAreaRef = useRef(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  // Extract variables wrapped in {{ }}
  useEffect(() => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [];
    let match;
    
    while ((match = regex.exec(currText)) !== null) {
      matches.push(match[1]);
    }
    
    setVariables([...new Set(matches)]); // Remove duplicates
  }, [currText]);

  const handleTextChange = (e) => {
    const val = e.target.value;
    setCurrText(val);
    updateNodeField(id, 'text', val); // Sync with Zustand store
  };

  const inputs = variables.map(v => ({ id: `${id}-${v}` }));
  const outputs = [{ id: `${id}-output` }];

  return (
    <BaseNode id={id} title="Text Template" inputs={inputs} outputs={outputs}>
      <label>Text Content:</label>
      <textarea 
        ref={textAreaRef}
        value={currText} 
        onChange={handleTextChange} 
        className="nodrag"
        style={{ width: '100%', minHeight: '60px', resize: 'none', overflow: 'hidden' }}
      />
    </BaseNode>
  );
};