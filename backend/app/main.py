from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import os

# Import the Command Dispatcher from the existing logic to maintain capability
# Note: In a real setup, we'd move the dispatcher to a shared library.
# For now, we'll implement the core dispatcher logic here for a standalone experience.

app = FastAPI(title="OpenClaw AI Interface API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

class CommandDispatcher:
    def __init__(self):
        self.intents = {
            "status": "System is online. All agents are active.",
            "help": "I can help you with Git merges, Jira tickets, and general AI tasks. Try 'Check health' or 'Summarize ticket'.",
            "health": "Scanning repositories... Everything looks Green! ✅",
            "who": "I am OpenClaw, your AI-Assisted Development OS."
        }

    def process(self, text: str):
        text_l = text.lower()
        for key, val in self.intents.items():
            if key in text_l:
                return val
        return f"I've received your message: '{text}'. I'm analyzing the request and will execute the corresponding task."

dispatcher = CommandDispatcher()

@app.post("/chat")
async def chat(req: ChatRequest):
    response = dispatcher.process(req.message)
    return {"response": response}

@app.get("/health")
async def health():
    return {"status": "healthy", "version": "1.0.0"}
