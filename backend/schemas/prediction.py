from pydantic import BaseModel
from typing import List, Optional

class ModelConfig(BaseModel):
    mode: str = "system"
    threshold: float = 0.5
    use_cleaner: bool = True
    mask_keywords: bool = False

class PredictionRequest(BaseModel):
    text: str
    model: Optional[str] = "indobert"
    config: Optional[ModelConfig] = None

class PredictionResponse(BaseModel):
    input_text: str
    clean_text: str
    prediction: str
    confidence: float
    is_body_shaming: bool
    model_used: str
    processing_time_ms: int

class BatchPredictionRequest(BaseModel):
    texts: List[str]
    model: Optional[str] = "indobert"

class BatchPredictionResponse(BaseModel):
    results: List[PredictionResponse]
    total: int
    processing_time_ms: int

class ModelFeedbackRequest(BaseModel):
    log_id: str
    correct_label: str
    user_comment: Optional[str] = None
