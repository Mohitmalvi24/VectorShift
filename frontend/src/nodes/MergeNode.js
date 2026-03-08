// nodes/MergeNode.js - New Node 2: Merges multiple inputs into a single output
import React, { useState } from 'react';
import BaseNode, { NodeSelect } from './BaseNode';

const MergeNode = ({ id, data }) => {
    const [strategy, setStrategy] = useState(data?.strategy || 'concatenate');

    const strategyOptions = [
        { value: 'concatenate', label: '🔗 Concatenate' },
        { value: 'json_merge', label: '📦 JSON Merge' },
        { value: 'array', label: '📋 As Array' },
        { value: 'template', label: '📄 Template' },
    ];

    return (
        <BaseNode
            id={id}
            title="Merge"
            icon="🔀"
            color="#14b8a6"
            inputs={[
                { id: 'input_a', label: 'Input A' },
                { id: 'input_b', label: 'Input B' },
                { id: 'input_c', label: 'Input C' },
            ]}
            outputs={[{ id: 'merged', label: 'Merged' }]}
        >
            <NodeSelect
                label="Strategy"
                value={strategy}
                onChange={(e) => setStrategy(e.target.value)}
                options={strategyOptions}
            />
            <div className="node-info-box">
                <span className="node-info-icon">ℹ️</span>
                <span>Combines multiple inputs into a single output using the selected strategy.</span>
            </div>
        </BaseNode>
    );
};

export default MergeNode;
