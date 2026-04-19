"use client";

import type { UserState, AttemptRecord } from "./types";

const KEY = "spen2026.state.v1";

export function defaultState(): UserState {
  return {
    level: "auto",
    mode: "bloque",
    attempts: [],
    seenIds: [],
    srs: {},
    streakCorrect: 0,
    streakWrong: 0,
    lastUpdated: Date.now(),
  };
}

export function loadState(): UserState {
  if (typeof window === "undefined") return defaultState();
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as UserState;
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function saveState(state: UserState) {
  if (typeof window === "undefined") return;
  state.lastUpdated = Date.now();
  window.localStorage.setItem(KEY, JSON.stringify(state));
}

export function pushAttempt(state: UserState, attempt: AttemptRecord): UserState {
  const attempts = [...state.attempts, attempt];
  const seenIds = state.seenIds.includes(attempt.questionId)
    ? state.seenIds
    : [...state.seenIds, attempt.questionId];
  const streakCorrect = attempt.correct ? state.streakCorrect + 1 : 0;
  const streakWrong = !attempt.correct ? state.streakWrong + 1 : 0;
  return { ...state, attempts, seenIds, streakCorrect, streakWrong };
}

export function resetState(): UserState {
  const s = defaultState();
  saveState(s);
  return s;
}
