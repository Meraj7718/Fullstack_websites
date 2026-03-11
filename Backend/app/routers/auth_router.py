# from fastapi import APIRouter, HTTPException
# from app.auth import create_access_token

# router = APIRouter(tags=["Auth"])

# # Hardcoded admin credentials (for now)
# ADMIN_USERNAME = "admin"
# ADMIN_PASSWORD = "admin123"


# @router.post("/login")
# def login(username: str, password: str):
#     if username != ADMIN_USERNAME or password != ADMIN_PASSWORD:
#         raise HTTPException(status_code=401, detail="Invalid credentials")

#     access_token = create_access_token({"sub": username})

#     return {
#         "access_token": access_token,
#         "token_type": "bearer"
#     }

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from app.auth import create_access_token

router = APIRouter(tags=["Auth"])

@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    if form_data.username != "admin" or form_data.password != "admin123":
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token({"sub": form_data.username})

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }