// nodes/nodeRegistry.js - Central registry for all node types
import InputNode from './InputNode';
import OutputNode from './OutputNode';
import LLMNode from './LLMNode';
import TextNode from './TextNode';
import FilterNode from './FilterNode';
import MergeNode from './MergeNode';
import TransformNode from './TransformNode';
import APINode from './APINode';
import ConditionalNode from './ConditionalNode';

// Node type definitions with metadata
export const nodeConfig = {
    customInput: {
        component: InputNode,
        label: 'Input',
        icon: '📥',
        color: '#10b981',
        category: 'core',
        description: 'Pipeline data input',
    },
    customOutput: {
        component: OutputNode,
        label: 'Output',
        icon: '📤',
        color: '#f59e0b',
        category: 'core',
        description: 'Pipeline data output',
    },
    llm: {
        component: LLMNode,
        label: 'LLM',
        icon: '🤖',
        color: '#8b5cf6',
        category: 'core',
        description: 'Large Language Model',
    },
    text: {
        component: TextNode,
        label: 'Text',
        icon: '📝',
        color: '#ec4899',
        category: 'core',
        description: 'Text with variables',
    },
    filter: {
        component: FilterNode,
        label: 'Filter',
        icon: '🔍',
        color: '#06b6d4',
        category: 'logic',
        description: 'Filter data by condition',
    },
    merge: {
        component: MergeNode,
        label: 'Merge',
        icon: '🔀',
        color: '#14b8a6',
        category: 'logic',
        description: 'Merge multiple inputs',
    },
    transform: {
        component: TransformNode,
        label: 'Transform',
        icon: '⚡',
        color: '#f97316',
        category: 'transform',
        description: 'Transform data',
    },
    api: {
        component: APINode,
        label: 'API Call',
        icon: '🌐',
        color: '#3b82f6',
        category: 'integration',
        description: 'Make API requests',
    },
    conditional: {
        component: ConditionalNode,
        label: 'Conditional',
        icon: '🔀',
        color: '#ef4444',
        category: 'logic',
        description: 'If/Else branching',
    },
};

// Build nodeTypes map for ReactFlow
export const nodeTypes = Object.entries(nodeConfig).reduce((acc, [key, config]) => {
    acc[key] = config.component;
    return acc;
}, {});

// Get grouped nodes by category
export const getNodesByCategory = () => {
    const categories = {};
    Object.entries(nodeConfig).forEach(([key, config]) => {
        if (!categories[config.category]) {
            categories[config.category] = [];
        }
        categories[config.category].push({ type: key, ...config });
    });
    return categories;
};

export default nodeConfig;
