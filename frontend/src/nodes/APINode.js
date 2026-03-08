// nodes/APINode.js - New Node 4: Makes API calls
import React, { useState } from 'react';
import BaseNode, { NodeSelect, NodeInput } from './BaseNode';

const APINode = ({ id, data }) => {
    const [url, setUrl] = useState(data?.url || '');
    const [method, setMethod] = useState(data?.method || 'GET');
    const [headers, setHeaders] = useState(data?.headers || '');

    const methodOptions = [
        { value: 'GET', label: '🟢 GET' },
        { value: 'POST', label: '🔵 POST' },
        { value: 'PUT', label: '🟡 PUT' },
        { value: 'DELETE', label: '🔴 DELETE' },
        { value: 'PATCH', label: '🟠 PATCH' },
    ];

    return (
        <BaseNode
            id={id}
            title="API Call"
            icon="🌐"
            color="#3b82f6"
            inputs={[
                { id: 'body', label: 'Body' },
                { id: 'params', label: 'Params' },
            ]}
            outputs={[
                { id: 'response', label: 'Response' },
                { id: 'status', label: 'Status' },
            ]}
        >
            <NodeSelect
                label="Method"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                options={methodOptions}
            />
            <NodeInput
                label="URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com/endpoint"
            />
            <NodeInput
                label="Headers"
                value={headers}
                onChange={(e) => setHeaders(e.target.value)}
                placeholder='{"Content-Type": "application/json"}'
            />
        </BaseNode>
    );
};

export default APINode;
