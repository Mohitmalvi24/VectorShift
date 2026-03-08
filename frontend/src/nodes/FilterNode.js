// nodes/FilterNode.js - New Node 1: Filters data based on conditions
import React, { useState } from 'react';
import BaseNode, { NodeSelect, NodeInput } from './BaseNode';

const FilterNode = ({ id, data }) => {
    const [field, setField] = useState(data?.field || '');
    const [operator, setOperator] = useState(data?.operator || 'equals');
    const [filterValue, setFilterValue] = useState(data?.filterValue || '');

    const operatorOptions = [
        { value: 'equals', label: '= Equals' },
        { value: 'not_equals', label: '≠ Not Equals' },
        { value: 'contains', label: '∈ Contains' },
        { value: 'greater_than', label: '> Greater Than' },
        { value: 'less_than', label: '< Less Than' },
        { value: 'regex', label: '~ Regex Match' },
    ];

    return (
        <BaseNode
            id={id}
            title="Filter"
            icon="🔍"
            color="#06b6d4"
            inputs={[{ id: 'data', label: 'Data' }]}
            outputs={[
                { id: 'passed', label: 'Passed' },
                { id: 'failed', label: 'Failed' },
            ]}
        >
            <NodeInput
                label="Field"
                value={field}
                onChange={(e) => setField(e.target.value)}
                placeholder="Field name to filter"
            />
            <NodeSelect
                label="Condition"
                value={operator}
                onChange={(e) => setOperator(e.target.value)}
                options={operatorOptions}
            />
            <NodeInput
                label="Value"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                placeholder="Compare value"
            />
        </BaseNode>
    );
};

export default FilterNode;
