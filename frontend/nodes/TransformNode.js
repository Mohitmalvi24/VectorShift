// nodes/TransformNode.js - New Node 3: Transforms data with various operations
import React, { useState } from 'react';
import BaseNode, { NodeSelect, NodeInput } from './BaseNode';

const TransformNode = ({ id, data }) => {
    const [operation, setOperation] = useState(data?.operation || 'uppercase');
    const [param, setParam] = useState(data?.param || '');

    const operationOptions = [
        { value: 'uppercase', label: '🔠 Uppercase' },
        { value: 'lowercase', label: '🔡 Lowercase' },
        { value: 'trim', label: '✂️ Trim' },
        { value: 'split', label: '📐 Split' },
        { value: 'replace', label: '🔄 Replace' },
        { value: 'json_parse', label: '📋 JSON Parse' },
        { value: 'base64_encode', label: '🔐 Base64 Encode' },
        { value: 'hash', label: '#️⃣ Hash (SHA256)' },
    ];

    return (
        <BaseNode
            id={id}
            title="Transform"
            icon="⚡"
            color="#f97316"
            inputs={[{ id: 'input', label: 'Input' }]}
            outputs={[{ id: 'output', label: 'Output' }]}
        >
            <NodeSelect
                label="Operation"
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                options={operationOptions}
            />
            {(operation === 'split' || operation === 'replace') && (
                <NodeInput
                    label="Parameter"
                    value={param}
                    onChange={(e) => setParam(e.target.value)}
                    placeholder={operation === 'split' ? 'Delimiter' : 'Old → New'}
                />
            )}
        </BaseNode>
    );
};

export default TransformNode;
