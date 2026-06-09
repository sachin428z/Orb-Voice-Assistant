# Orb Voice Assistant Implementation

## Tech Stack

```text
Next.js
Tailwind CSS
TypeScript
Web Speech API
Static Q&A file
```

## Not Used

```text
No WebRTC
No Gemini
No database
No Prisma
No dashboard
No admin panel
No AI API
```

## Web Flow

```text
User opens app
↓
Animated orb appears
↓
User clicks mic button
↓
Browser asks microphone permission
↓
User speaks question
↓
SpeechRecognition converts voice to text
↓
App checks local Q&A list
↓
If answer exists, app shows and speaks exact answer
↓
If answer does not exist, app says sorry
```

## Folder Structure

```text
orb-app/
├── README.md
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── .gitignore
│
├── public/
│   └── favicon.ico
│
└── app/
    ├── layout.tsx
    ├── page.tsx
    ├── globals.css
    ├── favicon.ico
    │
    ├── components/
    │   ├── Orb.tsx
    │   ├── VoiceControls.tsx
    │   └── AnswerDisplay.tsx
    │
    ├── data/
    │   └── qa.ts
    │
    ├── hooks/
    │   └── useVoiceAssistant.ts
    │
    ├── lib/
    │   └── findAnswer.ts
    │
    └── types/
        ├── qa.ts
        └── speech.ts
```

## Create Project

```bash
npx create-next-app@latest orb-app
```

Select:

```text
TypeScript: Yes
Tailwind CSS: Yes
App Router: Yes
src directory: No
```

Run:

```bash
cd orb-app
npm run dev
```

## Code

### `app/types/qa.ts`

```ts
export type QA = {
  question: string;
  answer: string;
};
```

### `app/types/speech.ts`

```ts
declare global {
  interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
  }

  interface SpeechRecognitionResultList {
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
  }

  interface SpeechRecognitionResult {
    readonly length: number;
    item(index: number): SpeechRecognitionAlternative;
    [index: number]: SpeechRecognitionAlternative;
    readonly isFinal: boolean;
  }

  interface SpeechRecognitionAlternative {
    readonly transcript: string;
    readonly confidence: number;
  }

  interface SpeechRecognitionErrorEvent extends Event {
    readonly error: string;
    readonly message: string;
  }

  interface SpeechRecognition extends EventTarget {
    grammars: unknown;
    lang: string;
    continuous: boolean;
    interimResults: boolean;
    maxAlternatives: number;
    onaudioend: ((this: SpeechRecognition, ev: Event) => void) | null;
    onaudiostart: ((this: SpeechRecognition, ev: Event) => void) | null;
    onend: ((this: SpeechRecognition, ev: Event) => void) | null;
    onerror: ((this: SpeechRecognition, ev: SpeechRecognitionErrorEvent) => void) | null;
    onnomatch: ((this: SpeechRecognition, ev: Event) => void) | null;
    onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => void) | null;
    onsoundend: ((this: SpeechRecognition, ev: Event) => void) | null;
    onsoundstart: ((this: SpeechRecognition, ev: Event) => void) | null;
    onspeechend: ((this: SpeechRecognition, ev: Event) => void) | null;
    onspeechstart: ((this: SpeechRecognition, ev: Event) => void) | null;
    onstart: ((this: SpeechRecognition, ev: Event) => void) | null;
    abort(): void;
    start(): void;
    stop(): void;
  }

  interface Window {
    SpeechRecognition?: new () => SpeechRecognition;
    webkitSpeechRecognition?: new () => SpeechRecognition;
  }
}

export {};
```

### `app/data/qa.ts`

```ts
import type { QA } from "@/types/qa";

export const qaList: QA[] = [
  {
    question: "hello",
    answer: "Hello, how can I help you?",
  },
  {
    question: "what is your name",
    answer: "My name is Orb.",
  },
  {
    question: "who created you",
    answer: "I was created for this project.",
  },
  {
    question: "what are your services",
    answer: "We provide web development services.",
  },
  {
    question: "where are you located",
    answer: "We are located in India.",
  },
];
```

### `app/lib/findAnswer.ts`

```ts
import type { QA } from "@/types/qa";

const fallbackAnswer = "Sorry, I don't know the answer.";

function normalizeText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[?.!,]/g, "")
    .replace(/\s+/g, " ");
}

export function findAnswer(question: string, qaList: QA[]) {
  const normalizedQuestion = normalizeText(question);

  const matchedQA = qaList.find((item) => {
    return normalizeText(item.question) === normalizedQuestion;
  });

  return matchedQA?.answer ?? fallbackAnswer;
}
```

### `app/hooks/useVoiceAssistant.ts`

```ts
"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { qaList } from "@/data/qa";
import { findAnswer } from "@/lib/findAnswer";

export function useVoiceAssistant() {
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState("");

  const isSupported = useMemo(() => {
    if (typeof window === "undefined") return false;

    return Boolean(
      window.SpeechRecognition || window.webkitSpeechRecognition
    );
  }, []);

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined") return;
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  }, []);

  const handleQuestion = useCallback(
    (spokenQuestion: string) => {
      const finalAnswer = findAnswer(spokenQuestion, qaList);

      setQuestion(spokenQuestion);
      setAnswer(finalAnswer);
      speak(finalAnswer);
    },
    [speak]
  );

  const startListening = useCallback(() => {
    setError("");

    if (!isSupported) {
      setError("Voice recognition is not supported in this browser.");
      return;
    }

    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) return;

    const recognition = new SpeechRecognitionAPI();
    recognitionRef.current = recognition;

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";

      if (transcript.trim()) {
        handleQuestion(transcript);
      }
    };

    recognition.onerror = () => {
      setError("Sorry, I could not listen properly.");
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }, [handleQuestion, isSupported]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  return {
    question,
    answer,
    error,
    isListening,
    isSupported,
    startListening,
    stopListening,
  };
}
```

### `app/components/Orb.tsx`

```tsx
type OrbProps = {
  isListening: boolean;
};

export function Orb({ isListening }: OrbProps) {
  return (
    <div className="relative flex h-72 w-72 items-center justify-center">
      <div
        className={[
          "absolute h-64 w-64 rounded-full blur-2xl transition duration-500",
          isListening ? "bg-cyan-400/40 scale-110" : "bg-violet-500/30",
        ].join(" ")}
      />

      <div
        className={[
          "orb-shape relative h-52 w-52 rounded-full",
          "bg-[radial-gradient(circle_at_35%_30%,#ffffff,#67e8f9_18%,#8b5cf6_48%,#111827_78%)]",
          "shadow-[0_0_80px_rgba(103,232,249,0.45)]",
          isListening ? "orb-listening" : "",
        ].join(" ")}
      >
        <div className="absolute inset-5 rounded-full bg-white/10 blur-xl" />
        <div className="absolute left-10 top-8 h-10 w-16 rounded-full bg-white/45 blur-md" />
      </div>
    </div>
  );
}
```

### `app/components/VoiceControls.tsx`

```tsx
type VoiceControlsProps = {
  isListening: boolean;
  isSupported: boolean;
  onStart: () => void;
  onStop: () => void;
};

export function VoiceControls({
  isListening,
  isSupported,
  onStart,
  onStop,
}: VoiceControlsProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={isListening ? onStop : onStart}
        disabled={!isSupported}
        className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-cyan-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isListening ? "Stop listening" : "Ask with voice"}
      </button>
    </div>
  );
}
```

### `app/components/AnswerDisplay.tsx`

```tsx
type AnswerDisplayProps = {
  question: string;
  answer: string;
  error: string;
};

export function AnswerDisplay({ question, answer, error }: AnswerDisplayProps) {
  return (
    <div className="min-h-32 w-full max-w-xl text-center">
      {question ? (
        <p className="text-sm text-cyan-100/80">Question: {question}</p>
      ) : null}

      {answer ? (
        <p className="mt-4 text-2xl font-semibold leading-snug text-white">
          {answer}
        </p>
      ) : null}

      {error ? (
        <p className="mt-4 text-sm font-medium text-red-200">{error}</p>
      ) : null}
    </div>
  );
}
```

### `app/page.tsx`

```tsx
"use client";

import { AnswerDisplay } from "@/components/AnswerDisplay";
import { Orb } from "@/components/Orb";
import { VoiceControls } from "@/components/VoiceControls";
import { useVoiceAssistant } from "@/hooks/useVoiceAssistant";

export default function Home() {
  const {
    question,
    answer,
    error,
    isListening,
    isSupported,
    startListening,
    stopListening,
  } = useVoiceAssistant();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 px-6 py-10 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#155e75_0%,transparent_38%),radial-gradient(circle_at_bottom,#4c1d95_0%,transparent_35%)]" />

      <section className="relative flex w-full max-w-3xl flex-col items-center gap-8">
        <Orb isListening={isListening} />

        <VoiceControls
          isListening={isListening}
          isSupported={isSupported}
          onStart={startListening}
          onStop={stopListening}
        />

        <AnswerDisplay question={question} answer={answer} error={error} />
      </section>
    </main>
  );
}
```

### `app/layout.tsx`

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orb Voice Assistant",
  description: "Simple voice orb assistant with static Q&A.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### `app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  box-sizing: border-box;
}

html,
body {
  min-height: 100%;
}

body {
  margin: 0;
}

.orb-shape {
  animation: orbFloat 5s ease-in-out infinite, orbMorph 8s ease-in-out infinite;
}

.orb-listening {
  animation: orbFloat 2.5s ease-in-out infinite, orbPulse 1.4s ease-in-out infinite;
}

@keyframes orbFloat {
  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-12px);
  }
}

@keyframes orbMorph {
  0%,
  100% {
    border-radius: 49% 51% 52% 48% / 46% 46% 54% 54%;
  }

  50% {
    border-radius: 55% 45% 46% 54% / 55% 48% 52% 45%;
  }
}

@keyframes orbPulse {
  0%,
  100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.08);
  }
}
```

## How To Feed Questions And Answers

Update only this file:

```text
app/data/qa.ts
```

Example:

```ts
export const qaList = [
  {
    question: "what are your services",
    answer: "We provide web development services.",
  },
  {
    question: "where are you located",
    answer: "We are located in India.",
  },
];
```

## Solved Errors & Improvements

The project originally contained several errors causing the build to fail:

1. **Path Alias Mapping Configuration:**
   - **Error:** TypeScript failed to resolve any of the `@/*` aliases (e.g., `@/types/qa`).
   - **Cause:** The project was created with folder structure under `app/` rather than `src/app/`, but `tsconfig.json` mapped `@/*` to `./*`.
   - **Resolution:** Corrected `tsconfig.json` paths mapping from `"@/*": ["./*"]` to `"@/*": ["./app/*"]`.

2. **Web Speech API Declarations:**
   - **Error:** `SpeechRecognition` was not found by TypeScript compile process.
   - **Cause:** Standard DOM typing libraries in TypeScript do not include experimental/non-standard APIs like the SpeechRecognition interface.
   - **Resolution:** Declared complete type interfaces for the Web Speech API globally inside `app/types/speech.ts`.

3. **Implicit `any` inside Hook Callback:**
   - **Error:** `Parameter 'event' implicitly has an 'any' type.` inside `app/hooks/useVoiceAssistant.ts`.
   - **Resolution:** Correctly typed the event handler parameter as `SpeechRecognitionEvent`.

4. **ESLint `no-explicit-any` violations:**
   - **Error:** Explicit `any` keywords in `speech.ts` violated strict linting configuration rules.
   - **Resolution:** Replaced all `any` uses in handlers return values with `void` and `grammars` type with `unknown`.

## Browser Note

Voice recognition works best in Chrome and Edge. Speech output works in most modern browsers.
