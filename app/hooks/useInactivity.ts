import { useEffect, useRef, useState, useCallback } from "react";

interface UseInactivityProps {
  timeout?: number;
  warningTime?: number;
  onTimeout?: () => void;
  isActive?: boolean;
}

export const useInactivity = ({
  timeout = 10 * 60 * 1000,
  warningTime = 60 * 1000,
  onTimeout,
  isActive = true,
}: UseInactivityProps) => {
  const [showWarning, setShowWarning] = useState(false);
  const [countdown, setCountdown] = useState(60);

  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const warningTimerRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const showWarningRef = useRef<boolean>(false);

  const startCountdown = useCallback(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }

    const effectiveWarningTime = Math.max(
      0,
      Math.min(warningTime, Math.max(0, timeout - 1000))
    );

    let timeLeft = Math.floor(effectiveWarningTime / 1000) || 0;
    setCountdown(timeLeft);

    countdownIntervalRef.current = setInterval(() => {
      timeLeft -= 1;
      setCountdown(timeLeft);

      if (timeLeft <= 0) {
        if (countdownIntervalRef.current) {
          clearInterval(countdownIntervalRef.current);
          countdownIntervalRef.current = null;
        }
        onTimeout?.();
      }
    }, 1000);
  }, [warningTime, onTimeout, timeout]);

  const resetTimer = useCallback(
    (forceWasWarning?: boolean) => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
      if (warningTimerRef.current) {
        clearTimeout(warningTimerRef.current);
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
        countdownIntervalRef.current = null;
      }

      const effectiveWarningTime = Math.max(
        0,
        Math.min(warningTime, Math.max(0, timeout - 1000))
      );
      setCountdown(Math.floor(effectiveWarningTime / 1000) || 0);

      if (!isActive) return;

      const wasWarningVisible =
        typeof forceWasWarning === "boolean"
          ? forceWasWarning
          : showWarningRef.current;

      const delay = wasWarningVisible
        ? timeout
        : Math.max(timeout - effectiveWarningTime, 1000);

      inactivityTimerRef.current = setTimeout(() => {
        setShowWarning(true);
        showWarningRef.current = true;
        startCountdown();
      }, delay);
    },
    [timeout, warningTime, isActive, startCountdown]
  );

  const handleActivity = useCallback(() => {
    if (!showWarningRef.current) resetTimer();
  }, [resetTimer]);

  const stayActive = useCallback(() => {
    setShowWarning(false);
    showWarningRef.current = false;
    resetTimer(true);
  }, [resetTimer]);

  useEffect(() => {
    showWarningRef.current = showWarning;
  }, [showWarning]);

  useEffect(() => {
    if (!isActive) return;

    const events = [
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
      "mousemove",
    ];

    events.forEach((event) => {
      window.addEventListener(event, handleActivity);
    });

    resetTimer();

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });

      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
      if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
      if (countdownIntervalRef.current)
        clearInterval(countdownIntervalRef.current);
    };
  }, [isActive, handleActivity, resetTimer]);

  return {
    showWarning,
    countdown,
    resetTimer,
    stayActive,
  };
};
