export const submitPipeline = async (nodes, edges) => {
  try {
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nodes, edges }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text);
    }

    const data = await response.json();

    alert(
      `Pipeline Summary\n\n` +
      `Nodes: ${data.num_nodes}\n` +
      `Edges: ${data.num_edges}\n` +
      `Is DAG: ${data.is_dag ? "Yes ✅" : "No ❌"}`
    );
  } catch (error) {
    console.error("SUBMIT ERROR:", error);
    alert("Failed to submit pipeline\n\nCheck console");
  }
};
