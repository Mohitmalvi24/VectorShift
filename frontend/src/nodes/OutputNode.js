// nodes/OutputNode.js
import React, { useState } from 'react';
import BaseNode, { NodeSelect, NodeInput } from './BaseNode';

const OutputNode = ({ id, data }) => {
    const [outputName, setOutputName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
    const [outputType, setOutputType] = useState(data?.outputType || 'Text');

    const typeOptions = [
        { value: 'Text', label: '📝 Text' },
        { value: 'Image', label: '🖼️ Image' },
        { value: 'File', label: '📁 File' },
        { value: 'Table', label: '📊 Table' },
    ];

    return (
        <BaseNode
            id={id}
            title="Output"
            icon="📤"
            color="#f59e0b"
            inputs={[{ id: 'value', label: 'Value' }]}
        >
            <NodeInput
                label="Name"
                value={outputName}
                onChange={(e) => setOutputName(e.target.value)}
                placeholder="Enter output name"
            />
            <NodeSelect
                label="Type"
                value={outputType}
                onChange={(e) => setOutputType(e.target.value)}
                options={typeOptions}
            />
        </BaseNode>
    );
};

export default OutputNode;
