import { useEffect, useRef, useState } from "react";
import { fetchSummary } from "../api/fetchSummary";
import type { Notes } from "@/src/shared/types/meeting.types";

const TIMEOUT_MS = 52_000;

const useMeetingSummary = () => {
  const [notes, setNotes] = useState<Notes | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const active = useRef<AbortController | null>(null);
  useEffect(
    () => () => {
      active.current?.abort();
      active.current = null;
    },
    [],
  );

  const resetError = () => {
    setError("");
  }

  const reset = () => {
    setNotes(null);
    setError("");
  };

  const submit = async (text: string) => {
    if (active.current) return;

    const controller = new AbortController();
    active.current = controller;
    setLoading(true);
    reset();

    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
      const result = await fetchSummary(text, controller.signal);
      if (active.current === controller) setNotes(result);
    } catch (err) {
      if (active.current !== controller) return;
      setError(
        err instanceof Error
          ? err.message
          : "Не удалось получить итоги. Попробуйте ещё раз.",
      );
    } finally {
      clearTimeout(timer);
      if (active.current === controller) {
        active.current = null;
        setLoading(false);
      }
    }
  };

  return { notes, loading, error, submit, reset, resetError };
};

export default useMeetingSummary;
