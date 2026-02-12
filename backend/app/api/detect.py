from fastapi import APIRouter
from pydantic import BaseModel, HttpUrl
from typing import List, Optional

from app.ml.scam_detector import predict_scam_probability


router = APIRouter()


class DetectRequest(BaseModel):
    text: str
    url: Optional[HttpUrl] = None
    context: Optional[str] = None  # e.g. email/website/whatsapp


class DetectResponse(BaseModel):
    scam_probability: float
    red_flags: List[str]
    verified_alternatives: List[str]
    recommendation: str


def simple_rule_based_detection(text: str) -> DetectResponse:
    """Very lightweight rule-based engine as a starting MVP.

    This will later be replaced/enhanced by the DistilBERT model,
    but is enough to demo the flow end-to-end.
    """
    red_flags: List[str] = []
    lowered = text.lower()

    if "gmail.com" in lowered or "yahoo.com" in lowered or "outlook.com" in lowered:
        red_flags.append("Suspicious public email domain (e.g. Gmail/Yahoo)")

    if "processing fee" in lowered or "registration fee" in lowered or "pay" in lowered and "fee" in lowered:
        red_flags.append("Upfront payment / fee mentioned")

    if "100% tuition" in lowered or "guaranteed" in lowered or "no exam" in lowered:
        red_flags.append("Unrealistic promises")

    # Very naive scoring based on number of red flags
    base_score = min(0.2 * len(red_flags), 0.99)
    if base_score == 0:
        recommendation = "SAFE"
    elif base_score < 0.5:
        recommendation = "CAUTION"
    else:
        recommendation = "AVOID"

    # Placeholder alternatives (will later come from DB / blockchain)
    alternatives = [
        "Fulbright-Nehru Fellowships (example placeholder)",
        "DAAD Scholarships (example placeholder)",
    ]

    return DetectResponse(
        scam_probability=base_score,
        red_flags=red_flags,
        verified_alternatives=alternatives,
        recommendation=recommendation,
    )


@router.post("/detect-scam", response_model=DetectResponse)
async def detect_scam(payload: DetectRequest) -> DetectResponse:
    """Combine ML prediction with simple rule-based heuristics.

    If the ML model fails to load (e.g., missing weights in the environment),
    gracefully fall back to purely rule-based detection.
    """
    rules_result = simple_rule_based_detection(payload.text)

    try:
        ml_result = predict_scam_probability(payload.text)
        ml_score = ml_result["scam_probability"]
        # Simple blend: 60% ML, 40% rules
        combined_score = float(0.6 * ml_score + 0.4 * rules_result.scam_probability)
    except Exception:
        # Fallback if transformers/torch not available
        combined_score = rules_result.scam_probability

    if combined_score == 0:
        recommendation = "SAFE"
    elif combined_score < 0.5:
        recommendation = "CAUTION"
    else:
        recommendation = "AVOID"

    return DetectResponse(
        scam_probability=combined_score,
        red_flags=rules_result.red_flags,
        verified_alternatives=rules_result.verified_alternatives,
        recommendation=recommendation,
    )

