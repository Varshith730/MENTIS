from fastapi import APIRouter

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/dashboard")
def user_dashboard():
    return {"message": "User dashboard data"}
