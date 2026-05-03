import torch
import torch.nn as nn
import pickle
import os
import time
import re
from transformers import AutoTokenizer, AutoModel
from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory
from collections import Counter

# --- Tokenizer Definition (Required for unpickling) ---

class BiLSTMTokenizer:
    def __init__(self, max_vocab=10000, max_len=128):
        self.max_vocab = max_vocab
        self.max_len = max_len
        self.word2idx = {}
        self.negation_words = {
            'tidak', 'bukan', 'jangan', 'belum',
            'tanpa', 'engga', 'gak', 'ga',
            'enggak', 'nggak', 'ngga'
        }
        raw_stopwords = set(StopWordRemoverFactory().get_stop_words())
        self.stopwords = raw_stopwords - self.negation_words

        self.slang_dict = {
            'gendutan': 'gendut', 'gembroot': 'gembrot',
            'cntik': 'cantik', 'jlek': 'jelek',
            'bdeee': 'badan', 'krus': 'kurus',
            'gmuks': 'gemuk', 'pdek': 'pendek',
        }

    def _normalize_slang(self, text):
        words = text.split()
        return ' '.join([self.slang_dict.get(w, w) for w in words])

    def _tokenize(self, text):
        text = self._normalize_slang(text)
        tokens = text.split()
        tokens = [t for t in tokens if t not in self.stopwords]
        return tokens

    def encode(self, text):
        tokens = self._tokenize(text)
        ids = [self.word2idx.get(t, 1) for t in tokens]
        if len(ids) > self.max_len:
            ids = ids[:self.max_len]
        else:
            ids += [0] * (self.max_len - len(ids))
        return ids

# --- Model Definitions (Must match the ones used for training) ---

class BiLSTMClassifier(nn.Module):
    def __init__(self, vocab_size, embed_dim=128, hidden_dim=128, num_layers=2, dropout=0.3):
        super().__init__()
        self.embedding = nn.Embedding(vocab_size, embed_dim, padding_idx=0)
        self.lstm = nn.LSTM(embed_dim, hidden_dim, num_layers, batch_first=True, dropout=dropout, bidirectional=True)
        self.fc = nn.Sequential(
            nn.Dropout(dropout), 
            nn.Linear(hidden_dim*2, 64), 
            nn.ReLU(), 
            nn.Dropout(dropout), 
            nn.Linear(64, 1)
        )
    
    def forward(self, x):
        emb = self.embedding(x)
        out, (h, c) = self.lstm(emb)
        h_cat = torch.cat((h[-2,:,:], h[-1,:,:]), dim=1)
        return self.fc(h_cat).squeeze(1)

class IndoBERTClassifier(nn.Module):
    def __init__(self, model_name, dropout=0.3):
        super().__init__()
        self.bert = AutoModel.from_pretrained(model_name)
        self.classifier = nn.Sequential(nn.Dropout(dropout), nn.Linear(768, 1))
    
    def forward(self, input_ids, attention_mask):
        out = self.bert(input_ids=input_ids, attention_mask=attention_mask)
        return self.classifier(out.pooler_output).squeeze(1)

# --- Loader Class ---

class ModelProvider:
    def __init__(self, model_dir: str):
        self.model_dir = model_dir
        self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
        
        # Paths
        self.bilstm_path = os.path.join(model_dir, "bilstm.pt")
        self.bilstm_tokenizer_path = os.path.join(model_dir, "bilstm_tokenizer.pkl")
        self.indobert_path = os.path.join(model_dir, "indobert.pt")
        self.indobert_name = "indobenchmark/indobert-base-p1"
        
        # Models & Tokenizers
        self.bilstm_model = None
        self.bilstm_tokenizer = None
        self.indobert_model = None
        self.indobert_tokenizer = None
        
        self.load_models()

    def load_models(self):
        print(f"Loading models from {self.model_dir} on {self.device}...")
        
        # Hack to make pickle find the class if it was saved in a notebook (__main__)
        import __main__
        __main__.BiLSTMTokenizer = BiLSTMTokenizer
        
        # Load BiLSTM Tokenizer
        with open(self.bilstm_tokenizer_path, 'rb') as f:
            self.bilstm_tokenizer = pickle.load(f)
        
        # Load BiLSTM Model
        bilstm_checkpoint = torch.load(self.bilstm_path, map_location=self.device)
        state_dict = bilstm_checkpoint.get('model_state_dict', bilstm_checkpoint)
        vocab_size = state_dict['embedding.weight'].shape[0]
        self.bilstm_model = BiLSTMClassifier(vocab_size=vocab_size).to(self.device)
        self.bilstm_model.load_state_dict(state_dict)
        self.bilstm_model.eval()
        
        # Load IndoBERT Tokenizer
        self.indobert_tokenizer = AutoTokenizer.from_pretrained(self.indobert_name)
        
        # Load IndoBERT Model
        self.indobert_model = IndoBERTClassifier(self.indobert_name).to(self.device)
        indobert_checkpoint = torch.load(self.indobert_path, map_location=self.device)
        bert_state_dict = indobert_checkpoint.get('model_state_dict', indobert_checkpoint)
        self.indobert_model.load_state_dict(bert_state_dict)
        self.indobert_model.eval()
        
        print("Models loaded successfully.")

    def predict_bilstm(self, text: str):
        ids = self.bilstm_tokenizer.encode(text)
        input_tensor = torch.tensor([ids], dtype=torch.long).to(self.device)
        with torch.no_grad():
            logits = self.bilstm_model(input_tensor)
            prob = torch.sigmoid(logits).item()
        return prob

    def predict_indobert_batch(self, texts: list[str], batch_size: int = 16):
        all_probs = []
        for i in range(0, len(texts), batch_size):
            batch_texts = texts[i:i+batch_size]
            enc = self.indobert_tokenizer(
                batch_texts, 
                max_length=128, 
                padding='max_length', 
                truncation=True, 
                return_tensors='pt'
            ).to(self.device)
            
            with torch.no_grad():
                logits = self.indobert_model(enc['input_ids'], enc['attention_mask'])
                probs = torch.sigmoid(logits).cpu().numpy().tolist()
                all_probs.extend(probs)
        return all_probs

    def predict_indobert(self, text: str):
        return self.predict_indobert_batch([text])[0]
