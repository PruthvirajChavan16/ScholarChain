from functools import lru_cache
from typing import List, Dict, Any

from transformers import AutoModelForSequenceClassification, AutoTokenizer
import torch


MODEL_NAME = "distilbert-base-uncased"  # can be swapped for a fine-tuned variant


@lru_cache(maxsize=1)
def get_model_and_tokenizer():
    """Lazy-load DistilBERT model + tokenizer.

    Note: the first call will download weights if not present locally.
    For hackathon use, it's fine to pay this cost once at startup.
    """
    tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
    model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME)
    model.eval()
    return tokenizer, model


def predict_scam_probability(text: str) -> Dict[str, Any]:
    """Return a probability (0-1) that the text is a scam using DistilBERT.

    This assumes a binary classifier head where index 1 represents "scam".
    For a more accurate model, you would fine-tune on labeled scholarship data.
    """
    tokenizer, model = get_model_and_tokenizer()
    inputs = tokenizer(text, truncation=True, padding=True, return_tensors="pt")

    with torch.no_grad():
        outputs = model(**inputs)
        logits = outputs.logits
        probs = torch.softmax(logits, dim=-1).squeeze().tolist()

    # Assume label 1 = "scam", label 0 = "legit"
    scam_prob = float(probs[1]) if len(probs) > 1 else float(probs[0])

    return {
        "scam_probability": scam_prob,
        "raw_logits": logits.detach().cpu().tolist(),
    }

