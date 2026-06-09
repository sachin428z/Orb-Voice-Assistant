"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { qaList } from "@/data/qa";
import { findAnswer } from "@/lib/findAnswer";

export function useVoiceAssistant() {
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState("");
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSupported(
        Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
      );
    }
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