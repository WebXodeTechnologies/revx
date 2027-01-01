from fastapi import FastAPI
from revx_ai.api.routes.health import router as health_router

app = FastAPI(
    title="RevX AI Service",
    version="0.1.0",
    description="Stateless Python AI & data processing engine for RevX",
)

app.include_router(health_router)