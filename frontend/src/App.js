// App.js - Main application with ReactFlow pipeline builder
import React, { useRef, useCallback, useState } from 'react';
import ReactFlow, {
  Controls,
  Background,
  MiniMap,
  Panel,
} from 'reactflow';
import 'reactflow/dist/style.css';
import useStore from './store';
import { nodeTypes } from './nodes/nodeRegistry';
import Toolbar from './toolbar';
import { submitPipeline, showPipelineAlert } from './submit';
import './App.css';

const App = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);
  const getNodeID = useStore((state) => state.getNodeID);
  const addNode = useStore((state) => state.addNode);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const nodeID = getNodeID(type);
      const newNode = {
        id: nodeID,
        type,
        position,
        data: { id: nodeID },
      };

      addNode(newNode);
    },
    [reactFlowInstance, getNodeID, addNode]
  );

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      setStatusMessage({ type: 'warning', text: 'Add some nodes to the pipeline first!' });
      setTimeout(() => setStatusMessage(null), 3000);
      return;
    }

    setIsSubmitting(true);
    setStatusMessage({ type: 'info', text: 'Analyzing pipeline...' });

    try {
      const result = await submitPipeline(nodes, edges);
      setStatusMessage({ type: 'success', text: 'Pipeline analyzed successfully!' });
      showPipelineAlert(result);
    } catch (error) {
      setStatusMessage({
        type: 'error',
        text: `Error: ${error.message}. Make sure the backend is running on port 8000.`,
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatusMessage(null), 5000);
    }
  };

  return (
    <div className="app">
      <Toolbar />
      <div className="canvas-container" ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onInit={setReactFlowInstance}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          fitView
          className="react-flow-canvas"
          defaultEdgeOptions={{
            type: 'smoothstep',
            animated: true,
          }}
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant="dots"
            gap={20}
            size={1}
            color="#374151"
          />
          <Controls className="flow-controls" />
          <MiniMap
            className="flow-minimap"
            nodeColor={(node) => {
              const colors = {
                customInput: '#10b981',
                customOutput: '#f59e0b',
                llm: '#8b5cf6',
                text: '#ec4899',
                filter: '#06b6d4',
                merge: '#14b8a6',
                transform: '#f97316',
                api: '#3b82f6',
                conditional: '#ef4444',
              };
              return colors[node.type] || '#6366f1';
            }}
            maskColor="#1118274d"
          />
          <Panel position="top-right" className="submit-panel">
            <button
              className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  Analyzing...
                </>
              ) : (
                <>
                  🚀 Submit Pipeline
                </>
              )}
            </button>
            {statusMessage && (
              <div className={`status-message status-${statusMessage.type}`}>
                {statusMessage.text}
              </div>
            )}
          </Panel>
          <Panel position="top-left" className="title-panel">
            <h1 className="app-title">
              <span className="title-icon">⚡</span>
              VectorShift
              <span className="title-badge">Pipeline Builder</span>
            </h1>
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
};

export default App;
