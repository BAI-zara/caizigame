import { NextRequest, NextResponse } from 'next/server';
import { cosineSimilarity, getEmbedding } from '@/lib/embedding';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const wordList = [
  'apple',
  'city',
  'ocean',
  'music',
  'fire',
  'forest',
  'mountain',
  'river',
  'garden',
  'storm',
  'sun',
  'moon',
  'star',
  'planet',
  'cloud',
  'rain',
  'snow',
  'wind',
  'desert',
  'island',
  'beach',
  'tree',
  'flower',
  'grass',
  'animal',
  'bird',
  'fish',
  'horse',
  'dog',
  'cat',
  'house',
  'school',
  'library',
  'market',
  'hospital',
  'airport',
  'station',
  'bridge',
  'road',
  'car',
  'train',
  'bicycle',
  'ship',
  'plane',
  'computer',
  'phone',
  'camera',
  'book',
  'paper',
  'pencil',
  'chair',
  'table',
  'window',
  'door',
  'kitchen',
  'coffee',
  'tea',
  'bread',
  'rice',
  'cheese',
  'orange',
  'banana',
  'grape',
  'lemon',
  'water',
  'juice',
  'dream',
  'memory',
  'love',
  'peace',
  'hope',
  'fear',
  'joy',
  'anger',
  'time',
  'space',
  'light',
  'shadow',
  'color',
  'sound',
  'voice',
  'song',
  'dance',
  'movie',
  'game',
  'art',
  'history',
  'science',
  'math',
  'language',
  'friend',
  'family',
  'child',
  'teacher',
  'doctor',
  'engineer',
  'artist',
  'writer',
  'worker',
  'king',
  'queen',
  'money',
  'gold',
  'silver',
  'energy',
  'machine',
  'robot',
  'flowerpot',
];

let secretWord = wordList[0];
let secretEmbedding: number[] | null = null;
const embeddingCache: Record<string, number[]> = {};

function normalizeWord(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function chooseSecretWord(previousWord?: string) {
  const availableWords =
    wordList.length > 1
      ? wordList.filter((word) => word !== previousWord)
      : wordList;

  return availableWords[Math.floor(Math.random() * availableWords.length)];
}

async function getCachedEmbedding(text: string) {
  const normalizedText = normalizeWord(text);

  if (embeddingCache[normalizedText]) {
    return embeddingCache[normalizedText];
  }

  const embedding = await getEmbedding(normalizedText);
  embeddingCache[normalizedText] = embedding;
  return embedding;
}

async function ensureSecretEmbedding() {
  if (!secretWord) {
    secretWord = chooseSecretWord();
  }

  if (!secretEmbedding) {
    secretEmbedding = await getCachedEmbedding(secretWord);
  }
}

async function resetSecretWord() {
  const previousWord = secretWord;
  secretWord = chooseSecretWord(previousWord);
  secretEmbedding = await getCachedEmbedding(secretWord);
}

export async function POST(request: NextRequest) {
  try {
    const { guess, reveal, reset } = await request.json();

    if (reset) {
      await resetSecretWord();
      return NextResponse.json({ ok: true });
    }

    if (reveal) {
      await ensureSecretEmbedding();

      const currentWord = secretWord;
      await resetSecretWord();

      return NextResponse.json({
        word: currentWord,
      });
    }

    if (!guess || typeof guess !== 'string' || guess.trim().length === 0) {
      return NextResponse.json(
        { error: 'Guess cannot be empty' },
        { status: 400 }
      );
    }

    const normalizedGuess = normalizeWord(guess);

    await ensureSecretEmbedding();

    if (!secretEmbedding) {
      throw new Error('Secret embedding was not initialized');
    }

    const guessEmbedding = await getCachedEmbedding(normalizedGuess);
    const similarity = cosineSimilarity(guessEmbedding, secretEmbedding);
    const numericScore = Math.max(0, Math.min(similarity * 100, 100));
    const score = numericScore.toFixed(4);
    const win = numericScore >= 90;
    const currentWord = secretWord;

    if (win) {
      await resetSecretWord();
    }

    return NextResponse.json({
      win,
      score,
      word: win ? currentWord : undefined,
    });
  } catch (error) {
    console.error('Local game route error:', error);
    return NextResponse.json(
      { error: 'Failed to calculate semantic similarity' },
      { status: 500 }
    );
  }
}
