import { useCallback, useEffect, useState } from 'react';
import {
  clearAssessmentHistory,
  isAssessmentSaved,
  readAssessmentHistory,
  removeAssessmentFromHistory,
  saveAssessmentToHistory,
} from '../services/storage';

export function useAssessmentHistory() {
  const [history, setHistory] = useState(() => readAssessmentHistory());

  useEffect(() => {
    const onStorage = (e) => {
      if (!e.key || e.key.startsWith('mindwell_')) {
        setHistory(readAssessmentHistory());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const saveRecord = useCallback((record) => {
    const next = saveAssessmentToHistory(record);
    setHistory(next);
    return next;
  }, []);

  const removeRecord = useCallback((id) => {
    const next = removeAssessmentFromHistory(id);
    setHistory(next);
    return next;
  }, []);

  const clearAll = useCallback(() => {
    const next = clearAssessmentHistory();
    setHistory(next);
    return next;
  }, []);

  const hasRecord = useCallback((id) => isAssessmentSaved(id), []);

  const summary = (() => {
    if (history.length === 0) {
      return {
        totalAssessments: 0,
        latestScore: null,
        averageScore: null,
        bestScore: null,
        avgUsageHours: 0,
        avgSleepHours: 0,
        avgStudyHours: 0,
        avgActivityHours: 0,
      };
    }

    const scores = history.map((h) => Number(h.predicted_score));
    const avg = (arr) =>
      Number((arr.reduce((sum, val) => sum + val, 0) / arr.length).toFixed(2));

    return {
      totalAssessments: history.length,
      latestScore: scores[0],
      averageScore: avg(scores),
      bestScore: Math.max(...scores),
      avgUsageHours: avg(
        history.map((h) => Number(h.input_features?.Avg_Daily_Usage_Hours || 0))
      ),
      avgSleepHours: avg(
        history.map((h) => Number(h.input_features?.Sleep_Hours_Per_Night || 0))
      ),
      avgStudyHours: avg(
        history.map((h) => Number(h.input_features?.Study_Hours || 0))
      ),
      avgActivityHours: avg(
        history.map((h) => Number(h.input_features?.Physical_Activity_Hours || 0))
      ),
    };
  })();

  return {
    history,
    summary,
    saveRecord,
    removeRecord,
    clearAll,
    hasRecord,
  };
}
