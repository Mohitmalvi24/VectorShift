// toolbar.js - Draggable node toolbar
import React, { useState } from 'react';
import { getNodesByCategory } from './nodes/nodeRegistry';

const categoryLabels = {
    core: '🧩 Core Nodes',
    logic: '🔀 Logic',
    transform: '⚡ Transform',
    integration: '🌐 Integration',
};

const DraggableNode = ({ type, label, icon, color, description }) => {
    const onDragStart = (event) => {
        event.dataTransfer.setData('application/reactflow', type);
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <div
            className="toolbar-node"
            draggable
            onDragStart={onDragStart}
            style={{ '--drag-color': color }}
        >
            <div className="toolbar-node-icon" style={{ background: `${color}22`, color }}>
                {icon}
            </div>
            <div className="toolbar-node-info">
                <span className="toolbar-node-label">{label}</span>
                <span className="toolbar-node-desc">{description}</span>
            </div>
        </div>
    );
};

const Toolbar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const categorizedNodes = getNodesByCategory();

    const filteredCategories = Object.entries(categorizedNodes).reduce((acc, [category, nodes]) => {
        const filtered = nodes.filter(
            (node) =>
                node.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
                node.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
        if (filtered.length > 0) {
            acc[category] = filtered;
        }
        return acc;
    }, {});

    return (
        <div className="toolbar">
            <div className="toolbar-header">
                <h2 className="toolbar-title">
                    <span className="toolbar-logo">⚡</span>
                    Pipeline Nodes
                </h2>
                <p className="toolbar-subtitle">Drag nodes to the canvas</p>
            </div>

            <div className="toolbar-search">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    placeholder="Search nodes..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
            </div>

            <div className="toolbar-nodes">
                {Object.entries(filteredCategories).map(([category, nodes]) => (
                    <div key={category} className="toolbar-category">
                        <h3 className="toolbar-category-label">
                            {categoryLabels[category] || category}
                        </h3>
                        {nodes.map((node) => (
                            <DraggableNode key={node.type} {...node} />
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Toolbar;
