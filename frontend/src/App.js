import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton, submitPipeline } from "./submit";
import { useStore } from "./store";

function App() {
  const { nodes, edges } = useStore();

  return (
    <div>
      <PipelineToolbar />
      <PipelineUI />
      <button onClick={() => submitPipeline(nodes, edges)}>Submit</button>
    </div>
  );
}

export default App;
