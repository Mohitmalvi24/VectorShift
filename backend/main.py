# backend/main.py
# Part 4: Backend Integration - FastAPI with /pipelines/parse endpoint

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from collections import defaultdict

app = FastAPI(title="VectorShift Pipeline API")

# CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class NodeData(BaseModel):
    id: str
    type: Optional[str] = None
    data: Optional[dict] = None
    position: Optional[dict] = None


class EdgeData(BaseModel):
    id: str
    source: str
    target: str
    sourceHandle: Optional[str] = None
    targetHandle: Optional[str] = None


class PipelineRequest(BaseModel):
    nodes: List[NodeData]
    edges: List[EdgeData]


class PipelineResponse(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool


def is_dag(nodes: List[NodeData], edges: List[EdgeData]) -> bool:
    """
    Check if the pipeline forms a Directed Acyclic Graph (DAG)
    using Kahn's algorithm (topological sort via BFS).
    """
    # Build adjacency list and in-degree count
    node_ids = {node.id for node in nodes}
    adj = defaultdict(list)
    in_degree = defaultdict(int)

    # Initialize in-degree for all nodes to 0
    for node_id in node_ids:
        in_degree[node_id] = 0

    # Build the graph
    for edge in edges:
        if edge.source in node_ids and edge.target in node_ids:
            adj[edge.source].append(edge.target)
            in_degree[edge.target] += 1

    # Start with nodes having in-degree 0
    queue = [node_id for node_id in node_ids if in_degree[node_id] == 0]
    visited_count = 0

    while queue:
        current = queue.pop(0)
        visited_count += 1

        for neighbor in adj[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # If all nodes were visited, it's a DAG
    return visited_count == len(node_ids)


@app.get("/")
def read_root():
    return {"message": "VectorShift Pipeline API is running"}


@app.post("/pipelines/parse", response_model=PipelineResponse)
def parse_pipeline(pipeline: PipelineRequest):
    """
    Parse the pipeline and return:
    - num_nodes: number of nodes
    - num_edges: number of edges
    - is_dag: whether the pipeline forms a DAG
    """
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)
    dag_result = is_dag(pipeline.nodes, pipeline.edges)

    return PipelineResponse(
        num_nodes=num_nodes,
        num_edges=num_edges,
        is_dag=dag_result,
    )
