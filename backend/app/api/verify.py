from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, Dict, Any


router = APIRouter()


class VerifyRequest(BaseModel):
    scholarship_id: str
    student_id: Optional[str] = None


class Credential(BaseModel):
    scholarship_name: str
    university: str
    amount: float
    issue_date: str
    blockchain_tx: str


class VerifyResponse(BaseModel):
    verified: bool
    credential: Optional[Credential] = None


@router.post("/verify-credential", response_model=VerifyResponse)
async def verify_credential(payload: VerifyRequest) -> VerifyResponse:
    """Stub implementation that mimics Algorand smart-contract verification.

    In a real deployment, this would:
      - Use py-algorand-sdk to query the app state for the given scholarship_id
      - Decode the stored credential fields
      - Return them if present, or verified=False if not found
    """
    # TODO: Replace this stub with real Algorand smart contract lookup.

    demo_registry: Dict[str, Dict[str, Any]] = {
        "VIT-MERIT-2026-12345": {
            "scholarship_name": "Merit Scholarship",
            "university": "VIT Pune",
            "amount": 100000.0,
            "issue_date": "2026-02-01",
            "blockchain_tx": "ALGO_TX_DEMO_123",
        }
    }

    data = demo_registry.get(payload.scholarship_id)
    if not data:
        return VerifyResponse(verified=False, credential=None)

    return VerifyResponse(verified=True, credential=Credential(**data))

