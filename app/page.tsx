'use client';

import { type FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';

const INITIAL_ATTEMPTS = 20;
const AD_BONUS_ATTEMPTS = 5;
const MODEL_ERROR_MESSAGE = '本地语义模型正在加载或加载失败，请刷新后重试。';

interface Guess {
  word: string;
  score: number;
  order: number;
}

type AdAction = 'attempts' | 'reveal' | null;

function normalizeGuess(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function getScoreColor(score: number) {
  if (score >= 90) return 'bg-green-600';
  if (score >= 75) return 'bg-yellow-500';
  if (score >= 60) return 'bg-orange-500';
  if (score >= 45) return 'bg-red-500';
  return 'bg-red-700';
}

function getTextColor(score: number) {
  if (score >= 90) return 'text-green-300';
  if (score >= 75) return 'text-yellow-300';
  if (score >= 60) return 'text-orange-300';
  if (score >= 45) return 'text-red-300';
  return 'text-red-400';
}

function getHintText(score: number) {
  if (score >= 90) return 'Perfect match!';
  if (score >= 75) return 'Very close.';
  if (score >= 60) return 'Warm guess.';
  if (score >= 45) return 'A little related.';
  return 'Far from target.';
}

function getScoreHint(score: number) {
  if (score >= 90) return '🔥 非常接近';
  if (score >= 75) return '🌡️ 接近';
  if (score >= 60) return '🌤️ 有点接近';
  if (score >= 40) return '🌥️ 一般';
  if (score >= 20) return '🌧️ 较远';
  return '❄️ 很远';
}

function formatScore(score: number) {
  return score.toFixed(4);
}

export default function Home() {
  const [answerWord, setAnswerWord] = useState('');
  const [input, setInput] = useState('');
  const [guesses, setGuesses] = useState<Guess[]>([]);
  const [attempts, setAttempts] = useState(INITIAL_ATTEMPTS);
  const [win, setWin] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [adAction, setAdAction] = useState<AdAction>(null);
  const [scoring, setScoring] = useState(false);

  const bestGuess = guesses[0];
  const usedWords = useMemo(
    () => new Set(guesses.map((guess) => normalizeGuess(guess.word))),
    [guesses]
  );
  const inputDisabled =
    win ||
    revealed ||
    attempts <= 0 ||
    adAction !== null ||
    scoring;
  const submitDisabled = inputDisabled || !input.trim();

  const startNewGame = () => {
    void fetch('/api/game', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reset: true }),
    });
    setAnswerWord('');
    setInput('');
    setGuesses([]);
    setAttempts(INITIAL_ATTEMPTS);
    setWin(false);
    setRevealed(false);
    setError('');
    setMessage('');
    setAdAction(null);
  };

  const handleGuess = async (event?: FormEvent) => {
    event?.preventDefault();

    if (inputDisabled) return;

    const normalized = normalizeGuess(input);
    if (!normalized) return;

    if (usedWords.has(normalized)) {
      setError(`You already guessed "${normalized}". Try another word.`);
      setMessage('');
      return;
    }

    setError('');
    setMessage('Calculating semantic similarity...');
    setScoring(true);

    try {
      const response = await fetch('/api/game', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guess: normalized }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(MODEL_ERROR_MESSAGE);
        setMessage('');
        return;
      }

      const score = Number(data.score);
      const nextGuess = {
        word: normalized,
        score,
        order: guesses.length + 1,
      };

      setAttempts((currentAttempts) => Math.max(0, currentAttempts - 1));
      setGuesses((currentGuesses) =>
        [...currentGuesses, nextGuess].sort((a, b) => b.score - a.score)
      );
      setInput('');

      if (score >= 90) {
        setWin(true);
        setAnswerWord(data.word || normalized);
        setMessage('You found the secret word.');
        return;
      }

      setMessage(getHintText(score));
    } catch {
      setError(MODEL_ERROR_MESSAGE);
      setMessage('');
    } finally {
      setScoring(false);
    }
  };

  const simulateAd = (action: Exclude<AdAction, null>) => {
    if (adAction) return;

    setAdAction(action);
    setError('');
    setMessage('Showing a simulated ad...');

    window.setTimeout(() => {
      if (action === 'attempts') {
        setAttempts((currentAttempts) => currentAttempts + AD_BONUS_ATTEMPTS);
        setMessage(`+${AD_BONUS_ATTEMPTS} attempts added.`);
        setAdAction(null);
      } else {
        void fetch('/api/game', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ reveal: true }),
        })
          .then(async (response) => {
            const data = await response.json();

            if (!response.ok) {
              throw new Error('Reveal failed');
            }

            setAnswerWord(data.word);
            setRevealed(true);
            setMessage(`The word was: ${data.word}`);
          })
          .catch(() => {
            setError(MODEL_ERROR_MESSAGE);
            setMessage('');
          })
          .finally(() => setAdAction(null));
      }
    }, 700);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white">
      <nav className="bg-black bg-opacity-50 p-4">
        <div className="mx-auto flex max-w-4xl justify-center space-x-6">
          <Link href="/" className="hover:text-purple-300">Home</Link>
          <Link href="/blog" className="hover:text-purple-300">Blog</Link>
          <Link href="/about" className="hover:text-purple-300">About</Link>
          <Link href="/contact" className="hover:text-purple-300">Contact</Link>
        </div>
      </nav>

      <main className="flex-1 px-4 py-8">
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="space-y-6">
            <div className="text-center lg:text-left">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-purple-200">
                Local word association mode
              </p>
              <h1 className="mb-2 text-4xl font-bold">GuessMind AI</h1>
              <p className="text-lg text-gray-300">
                Guess the hidden word using local embedding similarity. No external API calls.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-gray-800 p-4 text-center">
                <p className="text-sm text-gray-400">Attempts</p>
                <p className="text-3xl font-bold">{attempts}</p>
              </div>
              <div className="rounded-lg bg-gray-800 p-4 text-center">
                <p className="text-sm text-gray-400">Guesses</p>
                <p className="text-3xl font-bold">{guesses.length}</p>
              </div>
              <div className="rounded-lg bg-gray-800 p-4 text-center">
                <p className="text-sm text-gray-400">Best</p>
                <p className="text-3xl font-bold">{bestGuess ? `${formatScore(bestGuess.score)}%` : '0.0000%'}</p>
              </div>
            </div>

            {win && (
              <div className="space-y-4 rounded-lg bg-gradient-to-r from-green-600 to-green-500 p-6 text-center">
                <h2 className="text-2xl font-bold">🎉 You guessed it!</h2>
                <p className="text-lg">The word was: <strong>{answerWord}</strong></p>
                <button
                  onClick={startNewGame}
                  className="w-full rounded-lg bg-white py-3 font-semibold text-green-700 transition hover:bg-gray-100"
                >
                  Play Again
                </button>
              </div>
            )}

            {revealed && !win && (
              <div className="space-y-4 rounded-lg border border-yellow-300 bg-yellow-300/15 p-6 text-center">
                <h2 className="text-2xl font-bold text-yellow-200">Answer Revealed</h2>
                <p className="text-lg">The word was: <strong>{answerWord}</strong></p>
                <button
                  onClick={startNewGame}
                  className="w-full rounded-lg bg-yellow-300 py-3 font-semibold text-gray-950 transition hover:bg-yellow-200"
                >
                  Play Again
                </button>
              </div>
            )}

            {!win && !revealed && (
              <form onSubmit={handleGuess} className="space-y-4">
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder={
                    attempts > 0
                      ? 'Enter a word...'
                      : 'No attempts left'
                  }
                  disabled={inputDisabled}
                  className="w-full rounded-lg border border-gray-600 bg-gray-800 p-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={submitDisabled}
                  className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-4 text-lg font-semibold transition hover:from-purple-700 hover:to-blue-700 disabled:opacity-50"
                >
                  {scoring ? 'Calculating...' : 'Guess'}
                </button>
              </form>
            )}

            {(error || message || attempts <= 0) && !win && !revealed && (
              <div
                className={`rounded-lg border p-4 ${
                  error || attempts <= 0
                    ? 'border-red-700 bg-red-900 text-red-100'
                    : 'border-blue-500 bg-blue-950 text-blue-100'
                }`}
              >
                {error || (attempts <= 0 ? 'No attempts left. Watch an ad or reveal the answer.' : message)}
              </div>
            )}

            {bestGuess && !win && !revealed && (
              <div className={`${getScoreColor(bestGuess.score)} space-y-2 rounded-lg p-6 text-center`}>
                <p className="font-semibold text-gray-900">Current Best Match</p>
                <p className="text-3xl font-bold text-white">
                  {formatScore(bestGuess.score)}% {getScoreHint(bestGuess.score)}
                </p>
                <p className="text-sm text-gray-900">{getHintText(bestGuess.score)}</p>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => simulateAd('attempts')}
                disabled={adAction !== null || win}
                className="rounded-lg bg-green-500 px-4 py-3 font-semibold text-white transition hover:bg-green-600 disabled:opacity-50"
              >
                {adAction === 'attempts' ? 'Watching...' : `Watch Ad (+${AD_BONUS_ATTEMPTS} attempts)`}
              </button>
              <button
                onClick={() => simulateAd('reveal')}
                disabled={adAction !== null || win || revealed}
                className="rounded-lg bg-gray-700 px-4 py-3 font-semibold text-white transition hover:bg-gray-600 disabled:opacity-50"
              >
                {adAction === 'reveal' ? 'Watching...' : 'Reveal Answer'}
              </button>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-lg bg-gray-800 p-6">
              <h2 className="mb-4 text-xl font-semibold">Guess History</h2>
              {guesses.length === 0 ? (
                <p className="text-sm text-gray-400">Your guesses will appear here, ranked by score.</p>
              ) : (
                <div className="max-h-96 space-y-2 overflow-y-auto">
                  {guesses.map((guess, index) => (
                    <div
                      key={`${guess.word}-${guess.order}`}
                      className={`flex items-center justify-between gap-3 rounded border p-3 ${
                        index === 0
                          ? 'border-yellow-300 bg-yellow-300/15 shadow-sm shadow-yellow-900/30'
                          : guess.score >= 75
                          ? 'border-green-500/40 bg-green-900/25'
                          : 'border-gray-600 bg-gray-700'
                      }`}
                    >
                      <span className="min-w-0 flex-1 truncate font-medium">{guess.word}</span>
                      <div className="flex shrink-0 items-center gap-2">
                        {index === 0 && (
                          <span className="rounded bg-yellow-300 px-2 py-0.5 text-xs font-bold text-gray-950">
                            Best
                          </span>
                        )}
                        <span className={`text-lg font-bold ${getTextColor(guess.score)}`}>
                          {formatScore(guess.score)}% {getScoreHint(guess.score)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-lg bg-gray-800 p-6">
              <h2 className="mb-4 text-xl font-semibold">Leaderboard Style</h2>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between text-yellow-300">
                  <span>Top Guess</span>
                  <span>{bestGuess ? `${formatScore(bestGuess.score)}%` : '0.0000%'}</span>
                </li>
                <li className="flex justify-between text-gray-400">
                  <span>Attempts Left</span>
                  <span>{attempts}</span>
                </li>
                <li className="flex justify-between text-gray-400">
                  <span>Local Mode</span>
                  <span>No API</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <div className="mx-auto mt-12 max-w-4xl space-y-8">
          <section className="rounded-lg bg-gray-800 p-6">
            <h2 className="mb-4 text-2xl font-bold">How this local game works</h2>
            <p className="leading-relaxed text-gray-300">
              The game chooses a hidden word from a local word list. Each guess is embedded on the server
              with a local transformer model, compared with cosine similarity, then added to your history and
              sorted from highest score to lowest. A score of 90% or higher wins the round.
            </p>
          </section>

          <section className="rounded-lg bg-gray-800 p-6">
            <h2 className="mb-4 text-2xl font-bold">Tips to win</h2>
            <ul className="space-y-2 text-gray-300">
              <li>- Try broad category words first, such as fruit, city, sea, song, or heat.</li>
              <li>- Use the score history to move closer to the hidden word.</li>
              <li>- Watch a simulated ad when you need more attempts.</li>
            </ul>
          </section>
        </div>
      </main>

      <div className="bg-black bg-opacity-50 p-4 text-center">
        <p className="mb-2 text-gray-300">Made for local, offline-friendly play.</p>
        <p className="text-sm text-gray-400">This game uses no AI API or external guessing service.</p>
      </div>

      <footer className="space-x-4 p-4 text-center text-gray-400">
        <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
        <Link href="/terms" className="hover:text-white">Terms</Link>
        <Link href="/contact" className="hover:text-white">Contact</Link>
      </footer>
    </div>
  );
}
