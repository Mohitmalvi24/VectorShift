// nodes/ConditionalNode.js - New Node 5: If/Else branching logic
import React, { useState } from 'react';
import BaseNode, { NodeSelect, NodeInput } from './BaseNode';

const ConditionalNode = ({ id, data }) => {
    const [conditionType, setConditionType] = useState(data?.conditionType || 'contains');
    const [conditionValue, setConditionValue] = useState(data?.conditionValue || '');

    const conditionOptions = [
        { value: 'contains', label: '🔍 Contains' },
        { value: 'equals', label: '⚖️ Equals' },
        { value: 'starts_with', label: '▶️ Starts With' },
        { value: 'ends_with', label: '◀️ Ends With' },
        { value: 'is_empty', label: '⭕ Is Empty' },
        { value: 'is_number', label: '🔢 Is Number' },
        { value: 'regex', label: '📐 Regex Match' },
    ];

    return (
        <BaseNode
            id={id}
            title="Conditional"
            icon="🔀"
            color="#ef4444"
            inputs={[{ id: 'input', label: 'Input' }]}
            outputs={[
                { id: 'true', label: '✅ True' },
                { id: 'false', label: '❌ False' },
            ]}
        >
            <NodeSelect
                label="Condition"
                value={conditionType}
                onChange={(e) => setConditionType(e.target.value)}
                options={conditionOptions}
            />
            {conditionType !== 'is_empty' && conditionType !== 'is_number' && (
                <NodeInput
                    label="Value"
                    value={conditionValue}
                    onChange={(e) => setConditionValue(e.target.value)}
                    placeholder="Comparison value"
                />
            )}
            <div className="node-info-box">
                <span className="node-info-icon">💡</span>
                <span>Routes data to True or False output based on condition.</span>
            </div>
        </BaseNode>
    );
};

export default ConditionalNode;
