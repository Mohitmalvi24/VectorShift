// nodes/BaseNode.js
// Part 1: Node Abstraction - A reusable base component for all pipeline nodes
import React from 'react';
import { Handle, Position } from 'reactflow';

const BaseNode = ({
    id,
    title,
    icon,
    color = '#6366f1',
    inputs = [],
    outputs = [],
    children,
    width,
    height,
    className = '',
}) => {
    const gradientId = `gradient-${id}`;

    return (
        <div
            className={`base-node ${className}`}
            style={{
                width: width || 'auto',
                minWidth: 220,
                height: height || 'auto',
                '--node-color': color,
            }}
        >
            {/* Input Handles */}
            {inputs.map((input, index) => (
                <Handle
                    key={`input-${input.id || index}`}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${input.id || `input-${index}`}`}
                    className="handle handle-input"
                    style={{
                        top: inputs.length === 1
                            ? '50%'
                            : `${((index + 1) / (inputs.length + 1)) * 100}%`,
                    }}
                >
                    <span className="handle-label handle-label-left">{input.label || input.id}</span>
                </Handle>
            ))}

            {/* Node Header */}
            <div className="node-header" style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}>
                <svg width="0" height="0">
                    <defs>
                        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#fff" stopOpacity="0.6" />
                        </linearGradient>
                    </defs>
                </svg>
                <span className="node-icon">{icon}</span>
                <span className="node-title">{title}</span>
            </div>

            {/* Node Body */}
            <div className="node-body">
                {children}
            </div>

            {/* Output Handles */}
            {outputs.map((output, index) => (
                <Handle
                    key={`output-${output.id || index}`}
                    type="source"
                    position={Position.Right}
                    id={`${id}-${output.id || `output-${index}`}`}
                    className="handle handle-output"
                    style={{
                        top: outputs.length === 1
                            ? '50%'
                            : `${((index + 1) / (outputs.length + 1)) * 100}%`,
                    }}
                >
                    <span className="handle-label handle-label-right">{output.label || output.id}</span>
                </Handle>
            ))}
        </div>
    );
};

// Pre-built field components for quick node creation
export const NodeField = ({ label, children }) => (
    <div className="node-field">
        <label className="node-field-label">{label}</label>
        {children}
    </div>
);

export const NodeSelect = ({ label, value, onChange, options }) => (
    <NodeField label={label}>
        <select className="node-select" value={value} onChange={onChange}>
            {options.map((opt) => (
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                </option>
            ))}
        </select>
    </NodeField>
);

export const NodeInput = ({ label, value, onChange, placeholder, type = 'text' }) => (
    <NodeField label={label}>
        <input
            className="node-input"
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
        />
    </NodeField>
);

export const NodeTextArea = ({ label, value, onChange, placeholder, style }) => (
    <NodeField label={label}>
        <textarea
            className="node-textarea"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            style={style}
        />
    </NodeField>
);

export default BaseNode;
