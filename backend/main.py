from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/admission/6")
def media():
    return [
        {"category": "Instagram", "value": 40},
        {"category": "Walk-in", "value": 25},
        {"category": "Referral", "value": 15}
    ]

@app.get("/api/exam/9")
def qp():
    return {"value": 60, "min": 0, "max": 100}

@app.get("/api/admission/8")
def seats():
    return [
        {"category": "Filled", "value": 40},
        {"category": "Available", "value": 60}
    ]
