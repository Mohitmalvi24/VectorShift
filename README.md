# VectorShift Pipeline Builder - Full Stack Assessment

This repository contains the full-stack implementation for the VectorShift Frontend Technical Assessment.

## 🚀 Features
- **Frontend**: A visual pipeline builder built with React and ReactFlow.
- **Node Abstraction**: A reusable `BaseNode` component for rapid node development.
- **Custom Nodes**: Includes 9 total nodes (Input, Output, LLM, Text, Filter, Merge, Transform, API, and Conditional).
- **Part 3 Logic**: Dynamic resizing of text nodes and automatic handle generation from `{{ variable }}` tags.
- **Part 4 Integration**: A FastAPI backend that calculates node/edge counts and verifies if the graph is a Directed Acyclic Graph (DAG) using Kahn's algorithm.

---

## 🛠️ Getting Started

### 1. Prerequisites
- **Node.js**: v18+ 
- **Python**: v3.12+ 

### 2. Backend Setup
```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
The backend will be available at `http://localhost:8000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```
The application will open automatically at `http://localhost:3000`.

---

## 📂 Project Structure
- `frontend/`: The React application.
  - `src/nodes/`: All custom node components and the `BaseNode` abstraction.
- `backend/`: The FastAPI backend.
  - `main.py`: Contains the API endpoints and DAG validation logic.

## 📝 Part 3 Logic Details
The `TextNode` uses a custom hook to scan the input text for variables wrapped in double curly braces (e.g., `{{ variable_name }}`). For each unique variable found, an input handle is dynamically added to the left side of the node. The node also automatically adjusts its width and height to fit the text content.

## 📊 Part 4 Analysis
The "Submit Pipeline" button sends the current nodes and edges to the backend. The backend returns:
- `num_nodes`: Total number of nodes in the pipeline.
- `num_edges`: Total number of edges in the pipeline.
- `is_dag`: A boolean indicating if the graph is acyclic.

---
*Developed by Mohit Malvi*
