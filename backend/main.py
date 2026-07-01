from fastapi import FastAPI

app = FastAPI(
    title="TrustGuard AI API",
    description="AI-powered scam detection backend",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to TrustGuard AI Backend"
    }

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "TrustGuard AI API"
    }