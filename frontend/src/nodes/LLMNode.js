// nodes/LLMNode.js
import React from 'react';
import BaseNode from './BaseNode';

const LLMNode = ({ id, data }) => {
    return (
        <BaseNode
            id={id}
            title="LLM"
            icon="🤖"
            color="#8b5cf6"
            inputs={[
                { id: 'system', label: 'System' },
                { id: 'prompt', label: 'Prompt' },
            ]}
            outputs={[{ id: 'response', label: 'Response' }]}
        >
            <div className="node-info-box">
                <span className="node-info-icon">✨</span>
                <span>This is a Large Language Model node. Connect system prompt and user prompt inputs to generate AI responses.</span>
            </div>
        </BaseNode>
    );
};

export default LLMNode;
