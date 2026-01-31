from fastapi import APIRouter

router = APIRouter(prefix="/doctor", tags=["Doctor"])

@router.get("/stress-summary")
def stress_summary():
    # TEMP static data (no DB)
    return {
        "labels": ["Low", "Medium", "High"],
        "counts": [4, 6, 3]
    }
