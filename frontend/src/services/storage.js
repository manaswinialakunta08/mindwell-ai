const HISTORY_KEY = 'mindwell_assessment_history_v1';
const LATEST_KEY = 'mindwell_latest_result_v1';

export function readAssessmentHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function readLatestResult() {
  try {
    const raw = localStorage.getItem(LATEST_KEY);
    if (raw) return JSON.parse(raw);
    const history = readAssessmentHistory();
    return history.length > 0 ? history[0] : null;
  } catch {
    return null;
  }
}

export function setLatestResult(record) {
  try {
    localStorage.setItem(LATEST_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function saveAssessmentToHistory(record) {
  const existing = readAssessmentHistory();
  const filtered = existing.filter((item) => item.id !== record.id);
  const updated = [record, ...filtered].slice(0, 100);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    localStorage.setItem(LATEST_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota errors
  }
  return updated;
}

export function isAssessmentSaved(id) {
  if (!id) return false;
  return readAssessmentHistory().some((item) => item.id === id);
}

export function removeAssessmentFromHistory(id) {
  const updated = readAssessmentHistory().filter((item) => item.id !== id);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}

export function clearAssessmentHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
    localStorage.removeItem(LATEST_KEY);
  } catch {
    // Ignore
  }
  return [];
}

export function downloadPredictionJson(record) {
  const blob = new Blob([JSON.stringify(record, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `mindwell-assessment-${record.predicted_score}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
