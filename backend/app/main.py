from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import detect, verify, report
from app.db.session import init_db


def create_app() -> FastAPI:
    app = FastAPI(
        title="ScholarChain API",
        version="0.1.0",
        description="AI-powered scholarship scam detection and blockchain verification backend.",
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # For hackathon/demo; restrict in production
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(detect.router, prefix="/api/v1")
    app.include_router(verify.router, prefix="/api/v1")
    app.include_router(report.router, prefix="/api/v1")

    # Ensure DB tables exist (simple hackathon-friendly init)
    init_db()

    return app


app = create_app()

