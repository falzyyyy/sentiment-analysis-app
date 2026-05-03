export interface SentimentLog {
  id: string;
  input_text: string;
  clean_text: string;
  prediction: 'body_shaming' | 'non_body_shaming';
  confidence_score: number;
  is_body_shaming: boolean;
  model_used: string;
  processing_time_ms: number;
  created_at: string;
}

export interface ModelFeedback {
  id: string;
  log_id: string;
  correct_label: 'body_shaming' | 'non_body_shaming';
  user_comment?: string;
  created_at: string;
}

export interface ModelConfig {
  mode: 'system' | 'manual';
  threshold: number;
  use_cleaner: boolean;
  mask_keywords: boolean;
}

export interface PredictionRequest {
  text: string;
  model?: 'indobert' | 'bilstm';
  config?: ModelConfig;
}

export interface PredictionResponse {
  input_text: string;
  clean_text: string;
  prediction: 'body_shaming' | 'non_body_shaming';
  confidence: number;
  is_body_shaming: boolean;
  model_used: string;
  processing_time_ms: number;
}

export interface BatchPredictionResponse {
  results: PredictionResponse[];
  total: number;
  processing_time_ms: number;
}

export interface ModelInfo {
  name: string;
  base_model: string;
  task: string;
  metrics: {
    accuracy: number;
    f1_macro: number;
    precision: number;
    recall: number;
  };
  config: {
    epochs: number;
    batch_size: number;
    threshold: number;
  };
  date: string;
}
