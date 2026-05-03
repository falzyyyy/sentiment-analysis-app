import time
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import os

from schemas.prediction import (
    PredictionRequest, 
    PredictionResponse, 
    BatchPredictionRequest, 
    BatchPredictionResponse,
    ModelFeedbackRequest
)
from preprocessing.cleaner import TextCleaner
from models.loader import ModelProvider

app = FastAPI(title="Body Shaming Detection API", version="1.0")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to your Next.js domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize components
# Note: For HF Spaces, we might need to adjust paths
MODEL_DIR = os.getenv("MODEL_DIR", "../../results/output/models")
cleaner = TextCleaner()
provider = ModelProvider(MODEL_DIR)

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "device": str(provider.device)}

@app.post("/api/predict", response_model=PredictionResponse)
async def predict(request: PredictionRequest):
    start_time = time.time()
    
    # Use config or defaults
    config = request.config or ModelConfig()
    threshold = config.threshold if config.mode == "manual" else 0.5
    
    # Preprocessing
    if config.use_cleaner:
        # Update cleaner settings if manual
        if config.mode == "manual":
            cleaner.mask_keywords = config.mask_keywords
        else:
            cleaner.mask_keywords = False # Reset for system mode
            
        clean_text = cleaner.clean(request.text)
    else:
        clean_text = request.text # Use raw text if cleaner is OFF
        
    if not clean_text:
        raise HTTPException(status_code=400, detail="Text is empty")
        
    try:
        if request.model == "bilstm":
            prob = provider.predict_bilstm(clean_text)
            model_used = "BI-LSTM"
        else:
            prob = provider.predict_indobert(clean_text)
            model_used = "IndoBERT"
            
        # APPLY MANUAL THRESHOLD
        is_bs = prob >= threshold
        prediction = "body_shaming" if is_bs else "non_body_shaming"
        
        processing_time = int((time.time() - start_time) * 1000)
        
        return PredictionResponse(
            input_text=request.text,
            clean_text=clean_text,
            prediction=prediction,
            confidence=prob if is_bs else (1 - prob),
            is_body_shaming=is_bs,
            model_used=model_used,
            processing_time_ms=processing_time
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/predict/batch", response_model=BatchPredictionResponse)
async def predict_batch(request: BatchPredictionRequest):
    start_time = time.time()
    
    # 1. Preprocess all texts first
    cleaned_data = []
    for text in request.texts:
        clean_t = cleaner.clean(text)
        if clean_t:
            cleaned_data.append({"original": text, "clean": clean_t})
    
    if not cleaned_data:
        raise HTTPException(status_code=400, detail="No valid text found in CSV")

    # 2. Batch Predict
    clean_texts_only = [d["clean"] for d in cleaned_data]
    if request.model == "bilstm":
        # Bi-LSTM still loop-based because it's fast enough on CPU
        probs = [provider.predict_bilstm(t) for t in clean_texts_only]
        model_used = "BI-LSTM"
    else:
        # IndoBERT using optimized batch processing
        probs = provider.predict_indobert_batch(clean_texts_only)
        model_used = "IndoBERT"
            
    # 3. Assemble results
    results = []
    for i, prob in enumerate(probs):
        is_bs = prob >= 0.5
        prediction = "body_shaming" if is_bs else "non_body_shaming"
        
        results.append(PredictionResponse(
            input_text=cleaned_data[i]["original"],
            clean_text=cleaned_data[i]["clean"],
            prediction=prediction,
            confidence=prob if is_bs else (1 - prob),
            is_body_shaming=is_bs,
            model_used=model_used,
            processing_time_ms=0
        ))
        
    processing_time = int((time.time() - start_time) * 1000)
    
    return BatchPredictionResponse(
        results=results,
        total=len(results),
        processing_time_ms=processing_time
    )

@app.post("/api/feedback")
async def receive_feedback(request: ModelFeedbackRequest):
    # In a real app with Supabase, you'd save this to the DB.
    # For HF Spaces, we can log it or send it to an external DB.
    print(f"Feedback received for {request.log_id}: {request.correct_label}")
    return {"status": "feedback_received"}

@app.get("/api/model-info")
async def get_model_info():
    return [
        {
            "name": "IndoBERT",
            "base_model": "indobenchmark/indobert-base-p1",
            "task": "Binary Classification",
            "metrics": {"accuracy": 0.9950, "f1_macro": 0.9905}
        },
        {
            "name": "BI-LSTM",
            "base_model": "Custom Bi-LSTM",
            "task": "Binary Classification",
            "metrics": {"accuracy": 0.9813, "f1_macro": 0.9646}
        }
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
