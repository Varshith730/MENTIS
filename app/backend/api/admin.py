from fastapi import APIRouter

router = APIRouter(prefix="/admin", tags=["Admin"])

@router.get("/analytics")
def admin_analytics():
    return {"message": "Community-level anonymized analytics"}
