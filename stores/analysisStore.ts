import { create } from 'zustand';
import { SentimentLog, PredictionResponse, ModelConfig } from '@/lib/types';
import { predictSentiment } from '@/lib/api';

interface AnalysisState {
  // Input
  inputText: string;
  selectedModel: 'indobert' | 'bilstm';

  // Processing
  isAnalyzing: boolean;

  // Result
  currentResult: PredictionResponse | null;
  batchResults: PredictionResponse[];

  // History
  history: SentimentLog[];

  // Config
  modelConfig: ModelConfig;

  // Actions
  setInputText: (text: string) => void;
  setSelectedModel: (model: 'indobert' | 'bilstm') => void;
  updateConfig: (config: Partial<ModelConfig>) => void;
  analyze: () => Promise<void>;
  setBatchResults: (results: PredictionResponse[]) => void;
  clearResult: () => void;
  loadHistory: () => void;
  addToHistory: (result: PredictionResponse) => void;
  clearHistory: () => void;
}

const HISTORY_KEY = 'sentiment_history';
const MAX_HISTORY = 10;

function getStoredHistory(): SentimentLog[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveHistory(history: SentimentLog[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
}

export const useAnalysisStore = create<AnalysisState>((set, get) => ({
  inputText: '',
  selectedModel: 'indobert',
  isAnalyzing: false,
  currentResult: null,
  batchResults: [],
  history: [],
  modelConfig: {
    mode: 'system',
    threshold: 0.5,
    use_cleaner: true,
    mask_keywords: false,
  },

  setInputText: (text) => set({ inputText: text }),

  setSelectedModel: (model) => set({ selectedModel: model }),

  updateConfig: (config) => set((state) => ({
    modelConfig: { ...state.modelConfig, ...config }
  })),

  setBatchResults: (results) => set({ batchResults: results }),

  analyze: async () => {
    const { inputText, selectedModel, modelConfig } = get();
    if (!inputText.trim()) return;

    set({ isAnalyzing: true, currentResult: null });

    try {
      const result = await predictSentiment({
        text: inputText,
        model: selectedModel,
        config: modelConfig,
      });

      set({ currentResult: result, isAnalyzing: false });
      get().addToHistory(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      set({ isAnalyzing: false });
      throw error;
    }
  },

  clearResult: () => set({ currentResult: null, inputText: '' }),

  loadHistory: () => {
    const history = getStoredHistory();
    set({ history });
  },

  addToHistory: (result) => {
    const log: SentimentLog = {
      id: crypto.randomUUID(),
      input_text: result.input_text,
      clean_text: result.clean_text,
      prediction: result.prediction,
      confidence_score: result.confidence,
      is_body_shaming: result.is_body_shaming,
      model_used: result.model_used,
      processing_time_ms: result.processing_time_ms,
      created_at: new Date().toISOString(),
    };

    const updated = [log, ...get().history].slice(0, MAX_HISTORY);
    set({ history: updated });
    saveHistory(updated);
  },

  clearHistory: () => {
    set({ history: [] });
    if (typeof window !== 'undefined') {
      localStorage.removeItem(HISTORY_KEY);
    }
  },
}));
