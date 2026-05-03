import re
import string
import emoji
from Sastrawi.StopWordRemover.StopWordRemoverFactory import StopWordRemoverFactory

class TextCleaner:
    def __init__(self, mask_keywords=False):
        self.mask_keywords = mask_keywords
        self.negation_words = {
            'tidak', 'bukan', 'jangan', 'belum',
            'tanpa', 'engga', 'gak', 'ga',
            'enggak', 'nggak', 'ngga'
        }
        self.keywords = [
            # Berat badan
            'gendut', 'gembrot', 'gemuk', 'buncit', 'ndut',
            'tambun', 'obesitas', 'lemak', 'kurus',
            'kerempeng', 'ceking', 'tongkat', 'tulang', 'rangka',
            # Warna kulit
            'item', 'hitam', 'dekil', 'burik', 'gosong',
            'arang', 'negro',
            # Tinggi badan
            'pendek', 'cebol', 'kuntet', 'mini', 'kate',
            # Wajah
            'jelek', 'buruk', 'buluk', 'ancur', 'bopeng',
            'pesek', 'memble', 'jomplang',
            # Hinaan hewan
            'babi', 'monyet', 'gorila', 'gajah', 'kuda',
            'tikus', 'anjing',
            # Tambahan
            'norak', 'culun', 'kampungan', 'udik', 'bocil',
            # Body shaming implisit
            'ngaca', 'bercermin', 'introspeksi'
        ]

    def clean(self, text):
        if not isinstance(text, str): return ""
        text = text.lower()
        text = re.sub(r'http\S+|t\.co/\S+', '', text)
        text = re.sub(r'@\w+', '', text)
        text = re.sub(r'#\w+', '', text)
        text = re.sub(r'\d+', '', text)
        text = emoji.replace_emoji(text, '')
        text = text.translate(str.maketrans('', '', string.punctuation))
        text = re.sub(r'(.)\1{2,}', r'\1', text)
        text = re.sub(r'\s+', ' ', text).strip()

        if self.mask_keywords:
            words = text.split()
            masked = []
            for i, w in enumerate(words):
                prev = words[i-1] if i > 0 else ''
                is_negated = prev in self.negation_words
                is_keyword = any(kw in w for kw in self.keywords)
                if is_keyword and not is_negated:
                    masked.append('[MASK]')
                else:
                    masked.append(w)
            text = ' '.join(masked)

        return text
