from fastapi import FastAPI, Request, HTTPException
from typing import Dict
from fastapi.middleware.cors import CORSMiddleware
from uuid import uuid4
import uvicorn

app = FastAPI()

# Enable CORS for all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://www.figma.com","*"],  # Accept requests from any domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
tasks: Dict[str, Dict] = {}

# Endpoint 1: Create a task
@app.post("/tasks")
async def create_task(request: Request):
    data = await request.json()
    task_id = str(uuid4())
    tasks[task_id] = {
        "id": task_id,
        "title": data.get("title"),
        "description": data.get("description"),
        "status": "New"
    }
    print(f"Task created: {task_id} → {tasks[task_id]}")
    return tasks[task_id]

# Endpoint 2: Update task status
@app.put("/tasks/{task_id}/status")
async def update_status(task_id: str, request: Request):
    if task_id not in tasks:
        raise HTTPException(status_code=404, detail="Task not found")
    data = await request.json()
    old_status = tasks[task_id]["status"]
    new_status = data.get("status", old_status)
    tasks[task_id]["status"] = new_status
    print(f"Task updated: {task_id} → status changed from '{old_status}' to '{new_status}'")
    return tasks[task_id]

# Run with uvicorn
if __name__ == "__main__":
    uvicorn.run("op:app", port=8000, reload=True)
