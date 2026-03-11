# from fastapi import FastAPI
# from app.database import engine, Base
# from app.routers import booking, services
# from fastapi.middleware.cors import CORSMiddleware

# app = FastAPI()

# # ✅ ADD THIS BLOCK
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=[
#         "http://localhost:5173",
#         "http://127.0.0.1:5173",
#     ],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# Base.metadata.create_all(bind=engine)

# app.include_router(services.router)
# app.include_router(booking.router)

from fastapi import FastAPI
from app.database import engine, Base
from app.routers import booking, services, auth_router
from fastapi.middleware.cors import CORSMiddleware

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(services.router)
app.include_router(booking.router)
app.include_router(auth_router.router)