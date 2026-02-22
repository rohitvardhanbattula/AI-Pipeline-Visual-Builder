import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { useStore } from '../store';

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <BaseNode id={id} title="Output" inputs={[{id: 'value'}]}>
      <label>Name:</label>
      <input type="text" value={currName} onChange={(e) => {
          setCurrName(e.target.value);
          updateNodeField(id, 'outputName', e.target.value);
      }} className="nodrag" />
      <label>Type:</label>
      <select value={outputType} onChange={(e) => {
          setOutputType(e.target.value);
          updateNodeField(id, 'outputType', e.target.value);
      }} className="nodrag">
        <option value="Text">Text</option>
        <option value="Image">Image</option>
      </select>
    </BaseNode>
  );
};