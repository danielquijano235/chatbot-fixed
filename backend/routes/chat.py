import logging
from fastapi import APIRouter, UploadFile, File, HTTPException
from models.chat_models import ChatRequest, ChatResponse
from services.openai_service import get_chat_response

logger = logging.getLogger(__name__)
router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        message = await get_chat_response(request.messages)
        return ChatResponse(message=message)
    except Exception as e:
        logger.error("Chat error: %s", e)
        raise HTTPException(status_code=500, detail="Error procesando el mensaje")


@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    try:
        content = await file.read()
        return {
            "filename": file.filename,
            "size": len(content),
            "content_type": file.content_type,
            "message": f"Archivo '{file.filename}' recibido correctamente",
        }
    except Exception as e:
        logger.error("Upload error: %s", e)
        raise HTTPException(status_code=500, detail="Error subiendo el archivo")
