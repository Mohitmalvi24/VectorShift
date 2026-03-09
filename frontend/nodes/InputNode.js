// nodes/InputNode.js
import React, { useState } from 'react';
import BaseNode, { NodeSelect, NodeInput } from './BaseNode';

const InputNode = ({ id, data }) => {
    const [inputName, setInputName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
    const [inputType, setInputType] = useState(data?.inputType || 'Text');

    const typeOptions = [
        { value: 'Text', label: '📝 Text' },
        { value: 'File', label: '📁 File' },
        { value: 'Image', label: '🖼️ Image' },
        { value: 'Number', label: '🔢 Number' },
    ];

    return (
        <BaseNode
            id={id}
            title="Input"
            icon="📥"
            color="#10b981"
            outputs={[{ id: 'value', label: 'Value' }]}
        >
            <NodeInput
                label="Name"
                value={inputName}
                onChange={(e) => setInputName(e.target.value)}
                placeholder="Enter input name"
            />
            <NodeSelect
                label="Type"
                value={inputType}
                onChange={(e) => setInputType(e.target.value)}
                options={typeOptions}
            />
        </BaseNode>
    );
};

export default InputNode;
