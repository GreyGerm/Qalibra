from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

"""
Creacion del archivo principal de la api
"""

app = FastAPI(title="Qalibra API", version="0.1.0-beta")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health_check():
    return {"status": "ok", "service": "Qalibra Engine", "version": "0.1.0-beta"}
