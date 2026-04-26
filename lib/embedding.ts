import { pipeline } from '@xenova/transformers';

// The pipeline type from Transformers.js is broad; this module is server-only.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let extractor: any = null;
let transformerUnavailable = false;

const localConcepts = [
  ['apple', 'fruit', 'banana', 'orange', 'grape', 'lemon', 'food', 'juice', 'sweet', 'tree'],
  ['city', 'town', 'building', 'road', 'street', 'traffic', 'people', 'market', 'station', 'bridge'],
  ['ocean', 'sea', 'water', 'wave', 'beach', 'island', 'river', 'fish', 'ship', 'blue'],
  ['music', 'song', 'melody', 'sound', 'voice', 'dance', 'guitar', 'rhythm', 'movie', 'art'],
  ['fire', 'flame', 'heat', 'smoke', 'burn', 'light', 'sun', 'energy', 'storm', 'red'],
  ['forest', 'tree', 'flower', 'grass', 'garden', 'mountain', 'animal', 'bird', 'wind', 'rain'],
  ['book', 'paper', 'pencil', 'school', 'library', 'teacher', 'language', 'history', 'science', 'math'],
  ['computer', 'phone', 'camera', 'machine', 'robot', 'engineer', 'game', 'technology', 'screen', 'code'],
  ['love', 'peace', 'hope', 'joy', 'friend', 'family', 'child', 'memory', 'dream', 'heart'],
  ['money', 'gold', 'silver', 'king', 'queen', 'worker', 'doctor', 'artist', 'writer', 'house'],
];

function normalizeText(text: string) {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

function localFallbackEmbedding(text: string) {
  const normalizedText = normalizeText(text);
  const tokens = new Set(normalizedText.split(/[^a-z0-9]+/).filter(Boolean));
  const vector = localConcepts.map((concept) => {
    const bestMatch = concept.reduce((best, word) => {
      const exact = tokens.has(word) || normalizedText === word ? 1 : 0;
      const partial =
        normalizedText.includes(word) || word.includes(normalizedText) ? 0.65 : 0;
      const charOverlap =
        [...new Set(normalizedText)].filter((char) => word.includes(char)).length /
        Math.max(new Set(word).size, 1);

      return Math.max(best, exact, partial, charOverlap * 0.35);
    }, 0);

    return bestMatch;
  });
  const norm = Math.sqrt(vector.reduce((sum, value) => sum + value * value, 0));

  if (norm === 0) {
    return vector;
  }

  return vector.map((value) => value / norm);
}

export async function getEmbedding(text: string): Promise<number[]> {
  if (!transformerUnavailable) {
    try {
      if (!extractor) {
        console.log('Loading local embedding model...');
        extractor = await pipeline(
          'feature-extraction',
          'Xenova/all-MiniLM-L6-v2'
        );
      }

      const result = await extractor(text, {
        pooling: 'mean',
        normalize: true,
      });

      return Array.from(result.data as Float32Array);
    } catch (error) {
      transformerUnavailable = true;
      console.error('Local Transformers.js embedding failed:', error);
    }
  }

  return localFallbackEmbedding(text);
}

export function cosineSimilarity(a: number[], b: number[]) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
