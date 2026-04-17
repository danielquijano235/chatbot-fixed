import os
from openai import AsyncOpenAI
from models.chat_models import Message
from typing import List

client = AsyncOpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPT = (
    "You are a helpful, friendly, and concise AI assistant. "
    "Answer clearly and accurately. If the user writes in Spanish, reply in Spanish."
)


async def get_chat_response(messages: List[Message]) -> str:
    formatted = [{"role": "system", "content": SYSTEM_PROMPT}]
    formatted += [{"role": m.role, "content": m.content} for m in messages]

    response = await client.chat.completions.create(
        model=os.getenv("OPENAI_MODEL", "gpt-4o-mini"),
        messages=formatted,
        max_tokens=2048,
        temperature=0.7,
    )
    return response.choices[0].message.content or ""
