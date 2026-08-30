"""
FastAPI layer. This is the actual API Next.js will talk to.
It reuses Django's ORM (Todo model) for all database access, so we
get FastAPI's speed/auto-docs/async support on top of Django's
migrations + admin panel.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from asgiref.sync import sync_to_async

from .models import Todo
from .schemas import TodoCreate, TodoUpdate, TodoOut

api = FastAPI(title="Todo API (FastAPI + Django ORM)")

api.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@api.get("/todos", response_model=list[TodoOut])
async def list_todos():
    todos = await sync_to_async(list)(Todo.objects.all().order_by("-created_at"))
    return todos


@api.post("/todos", response_model=TodoOut, status_code=201)
async def create_todo(payload: TodoCreate):
    todo = await sync_to_async(Todo.objects.create)(title=payload.title)
    return todo


@api.patch("/todos/{todo_id}", response_model=TodoOut)
async def update_todo(todo_id: int, payload: TodoUpdate):
    try:
        todo = await sync_to_async(Todo.objects.get)(id=todo_id)
    except Todo.DoesNotExist:
        raise HTTPException(status_code=404, detail="Todo not found")

    if payload.title is not None:
        todo.title = payload.title
    if payload.completed is not None:
        todo.completed = payload.completed
    await sync_to_async(todo.save)()
    return todo


@api.delete("/todos/{todo_id}", status_code=204)
async def delete_todo(todo_id: int):
    try:
        todo = await sync_to_async(Todo.objects.get)(id=todo_id)
    except Todo.DoesNotExist:
        raise HTTPException(status_code=404, detail="Todo not found")
    await sync_to_async(todo.delete)()
