// submit.js - Part 4: Backend Integration
// Sends nodes and edges to the /pipelines/parse endpoint

export const submitPipeline = async (nodes, edges) => {
    try {
        const response = await fetch('http://localhost:8000/pipelines/parse', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nodes: nodes.map((node) => ({
                    id: node.id,
                    type: node.type,
                    data: node.data,
                    position: node.position,
                })),
                edges: edges.map((edge) => ({
                    id: edge.id,
                    source: edge.source,
                    target: edge.target,
                    sourceHandle: edge.sourceHandle,
                    targetHandle: edge.targetHandle,
                })),
            }),
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Pipeline submission error:', error);
        throw error;
    }
};

// Display alert with pipeline analysis results
export const showPipelineAlert = (result) => {
    const dagStatus = result.is_dag ? '✅ Yes' : '❌ No';
    const message = `📊 Pipeline Analysis Results\n\n` +
        `🔵 Number of Nodes: ${result.num_nodes}\n` +
        `🔗 Number of Edges: ${result.num_edges}\n` +
        `🔄 Is Directed Acyclic Graph (DAG): ${dagStatus}\n\n` +
        (result.is_dag
            ? '✅ Your pipeline is a valid DAG! It can be executed in order.'
            : '⚠️ Your pipeline contains cycles. Please remove circular connections.');

    alert(message);
};
