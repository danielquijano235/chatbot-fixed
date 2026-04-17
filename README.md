# AI Chatbot — React + FastAPI + OpenAI

Chatbot web full-stack con frontend en React/TypeScript y backend en Python/FastAPI.

---

## Estructura del proyecto

```
chatbot/
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── routes/chat.py
│   ├── services/openai_service.py
│   └── models/chat_models.py
└── frontend/
    ├── package.json
    ├── vite.config.ts
    ├── .env.example
    └── src/
        ├── components/    # ChatContainer, MessageBubble, MessageInput, LoadingIndicator
        ├── pages/         # ChatPage
        ├── hooks/         # useChat
        ├── services/      # api.ts
        └── types/         # index.ts
```

---

## Instalación y ejecución

### 1. Backend (Python/FastAPI)

```bash
cd chatbot/backend

# Crear entorno virtual
python -m venv venv

# Activar (Windows)
venv\Scripts\activate

# Instalar dependencias
pip install -r requirements.txt

# Configurar variables de entorno
copy .env.example .env
# Edita .env y agrega tu OPENAI_API_KEY

# Ejecutar servidor
uvicorn main:app --reload --port 8000
```

El backend estará disponible en: http://localhost:8000
Documentación automática: http://localhost:8000/docs

### 2. Frontend (React/TypeScript)

```bash
cd chatbot/frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
copy .env.example .env
# El archivo ya tiene la URL correcta por defecto

# Ejecutar servidor de desarrollo
npm run dev
```

El frontend estará disponible en: http://localhost:5173

---

## Variables de entorno

### Backend — `.env`
```
OPENAI_API_KEY=sk-tu_clave_aqui
OPENAI_MODEL=gpt-4o-mini
```

### Frontend — `.env`
```
VITE_API_URL=http://localhost:8000/api
```

---

## Endpoints del API

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /health | Health check |
| POST | /api/chat | Enviar mensaje al chatbot |
| POST | /api/upload | Subir un archivo |

---

## Funcionalidades

- Chat en tiempo real con OpenAI (gpt-4o-mini por defecto)
- Historial de conversación completo por sesión
- Subida de archivos (clip icon)
- Animación de carga (tres puntos rebotando)
- Scroll automático al último mensaje
- Textarea auto-expandible
- Burbujas de chat diferenciadas (usuario/asistente)
- Diseño responsive (naranja/blanco)
- Manejo de errores con mensajes claros
- Botón para nueva conversación
