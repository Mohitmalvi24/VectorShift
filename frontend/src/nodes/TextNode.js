// nodes/TextNode.js
// Part 3: Text Node Logic - Dynamic resizing + variable detection with handles
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';

const TextNode = ({ id, data }) => {
    const [text, setText] = useState(data?.text || '{{ input }}');
    const [variables, setVariables] = useState([]);
    const [nodeSize, setNodeSize] = useState({ width: 260, height: 'auto' });
    const textareaRef = useRef(null);

    // Part 3: Detect variables in {{ variable }} pattern
    const extractVariables = useCallback((inputText) => {
        const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
        const vars = [];
        let match;
        while ((match = regex.exec(inputText)) !== null) {
            if (!vars.includes(match[1])) {
                vars.push(match[1]);
            }
        }
        return vars;
    }, []);

    // Part 3: Update variables and resize when text changes
    useEffect(() => {
        const detectedVars = extractVariables(text);
        setVariables(detectedVars);

        // Dynamic resizing based on text content
        if (textareaRef.current) {
            const textarea = textareaRef.current;
            textarea.style.height = 'auto';
            textarea.style.height = `${Math.max(60, textarea.scrollHeight)}px`;

            // Adjust width based on longest line
            const lines = text.split('\n');
            const longestLine = Math.max(...lines.map((l) => l.length));
            const newWidth = Math.max(260, Math.min(500, longestLine * 8 + 40));
            setNodeSize((prev) => ({ ...prev, width: newWidth }));
        }
    }, [text, extractVariables]);

    const handleChange = (e) => {
        setText(e.target.value);
    };

    return (
        <div
            className="base-node"
            style={{
                width: nodeSize.width,
                '--node-color': '#ec4899',
            }}
        >
            {/* Dynamic Variable Handles on the left */}
            {variables.map((variable, index) => (
                <Handle
                    key={`var-${variable}`}
                    type="target"
                    position={Position.Left}
                    id={`${id}-${variable}`}
                    className="handle handle-input handle-variable"
                    style={{
                        top: variables.length === 1
                            ? '50%'
                            : `${((index + 1) / (variables.length + 1)) * 100}%`,
                    }}
                >
                    <span className="handle-label handle-label-left variable-handle-label">
                        {variable}
                    </span>
                </Handle>
            ))}

            {/* Node Header */}
            <div className="node-header" style={{ background: 'linear-gradient(135deg, #ec4899, #ec489988)' }}>
                <span className="node-icon">📝</span>
                <span className="node-title">Text</span>
                {variables.length > 0 && (
                    <span className="variable-badge">{variables.length} var{variables.length > 1 ? 's' : ''}</span>
                )}
            </div>

            {/* Node Body */}
            <div className="node-body">
                <div className="node-field">
                    <label className="node-field-label">
                        Text Content
                    </label>
                    <textarea
                        ref={textareaRef}
                        className="node-textarea text-node-textarea"
                        value={text}
                        onChange={handleChange}
                        placeholder='Type text here... Use {{ variableName }} for variables'
                        style={{
                            minHeight: 60,
                            resize: 'none',
                            overflow: 'hidden',
                        }}
                    />
                </div>
                {variables.length > 0 && (
                    <div className="variables-display">
                        <div className="variables-title">🔗 Detected Variables:</div>
                        <div className="variables-list">
                            {variables.map((v) => (
                                <span key={v} className="variable-tag">{`{{ ${v} }}`}</span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Output Handle */}
            <Handle
                type="source"
                position={Position.Right}
                id={`${id}-output`}
                className="handle handle-output"
                style={{ top: '50%' }}
            >
                <span className="handle-label handle-label-right">Output</span>
            </Handle>
        </div>
    );
};

export default TextNode;
