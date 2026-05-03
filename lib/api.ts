import { PredictionRequest, PredictionResponse, BatchPredictionResponse, ModelInfo } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function predictSentiment(request: PredictionRequest): Promise<PredictionResponse> {
  const res = await fetch(`${API_BASE_URL}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || `API error: ${res.status}`);
  }

  return res.json();
}

export async function predictBatch(
  texts: string[],
  model: 'indobert' | 'bilstm' = 'indobert'
): Promise<BatchPredictionResponse> {
  const res = await fetch(`${API_BASE_URL}/api/predict/batch`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ texts, model }),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || `API error: ${res.status}`);
  }

  return res.json();
}

export async function submitFeedback(
  logId: string,
  correctLabel: 'body_shaming' | 'non_body_shaming',
  comment?: string
): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/api/feedback`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      log_id: logId,
      correct_label: correctLabel,
      user_comment: comment,
    }),
  });

  if (!res.ok) {
    throw new Error('Failed to submit feedback');
  }
}

export async function getModelInfo(): Promise<ModelInfo[]> {
  const res = await fetch(`${API_BASE_URL}/api/model-info`);

  if (!res.ok) {
    throw new Error('Failed to fetch model info');
  }

  return res.json();
}

export async function healthCheck(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`);
    return res.ok;
  } catch {
    return false;
  }
}
