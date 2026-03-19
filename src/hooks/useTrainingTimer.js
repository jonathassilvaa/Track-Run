import { useCallback, useEffect, useState } from "react";
import { speak } from "@/app/services/speechService";

export const useTrainingTimer = (series) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const start = () => {
    if (!series.length) return;
    if (isRunning) return; // evita múltiplos starts

    setIsFinished(false);

    speak("Starting in 3");

    setTimeout(() => speak("2"), 1000);
    setTimeout(() => speak("1"), 2000);

    setTimeout(() => {
      const first = series[0];

      setCurrentIndex(0);
      setTimeLeft(first.duration);
      setIsRunning(true);

      speak(first.type === "run" ? "Run" : "Walk");
    }, 3000);
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    setCurrentIndex(0);
    setTimeLeft(0);
    setIsFinished(false);
  };

  const nextStep = useCallback(() => {
    setCurrentIndex((prevIndex) => {
      if (prevIndex < series.length - 1) {
        const nextIndex = prevIndex + 1;
        const next = series[nextIndex];

        setTimeLeft(next.duration);
        speak(next.type === "run" ? "Time to run" : "Time to walk");

        return nextIndex;
      } else {
        setIsRunning(false);
        setIsFinished(true);
        speak("Workout finished");
        return prevIndex;
      }
    });
  }, [series]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        // 🔊 aviso antes da troca
        if (prev === 3) {
          speak("Get ready");
        }

        if (prev <= 1) {
          nextStep();
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, nextStep]);

  const currentStep = series[currentIndex] || null;

  return {
    currentStep,
    currentIndex,
    timeLeft,
    isRunning,
    isFinished,
    start,
    pause,
    reset,
  };
};
