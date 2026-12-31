"use client";
import {
  createContext,
  useContext,
  useSyncExternalStore,
  ReactNode,
} from "react";
import { Preferences } from "@/types";
import { DEMO_DATE } from "@/data/mock";
import { koreaToday } from "./date";
const KEY = "fairhub-mvp-v1";
type State = { read: string[]; bookmarks: string[]; preferences: Preferences };
const initial: State = {
  read: ["6", "9", "11", "15", "20", "23"],
  bookmarks: [],
  preferences: { email: true, deadline: true, demoMode: true },
};
type Snapshot = State & { ready: boolean; storageError: string };
const server: Snapshot = { ...initial, ready: false, storageError: "" };
let snapshot: Snapshot = server;
let loaded = false;
const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((fn) => fn());
}
function readStorage() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      snapshot = { ...initial, ready: true, storageError: "" };
      return;
    }
    const v = JSON.parse(raw);
    if (!Array.isArray(v.read) || !Array.isArray(v.bookmarks))
      throw Error("Invalid");
    snapshot = {
      read: v.read.filter((s: unknown) => typeof s === "string"),
      bookmarks: v.bookmarks.filter((s: unknown) => typeof s === "string"),
      preferences: {
        ...initial.preferences,
        ...Object.fromEntries(
          Object.entries(v.preferences ?? {}).filter(
            ([k, val]) => k in initial.preferences && typeof val === "boolean",
          ),
        ),
      },
      ready: true,
      storageError: "",
    };
  } catch {
    snapshot = {
      ...initial,
      ready: true,
      storageError:
        "저장된 상태를 불러오지 못했습니다. 기본 상태로 이용할 수 있습니다.",
    };
  }
}
function onStorage(e: StorageEvent) {
  if (e.key === KEY || e.key === null) {
    readStorage();
    emit();
  }
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!loaded) {
    loaded = true;
    readStorage();
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
function getSnapshot() {
  return snapshot;
}
function getServerSnapshot() {
  return server;
}
function update(fn: (s: State) => State) {
  const next = fn(snapshot);
  let storageError = "";
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        read: next.read,
        bookmarks: next.bookmarks,
        preferences: next.preferences,
      }),
    );
  } catch {
    storageError =
      "브라우저 저장 공간을 사용할 수 없어 변경 사항이 새로고침 후 유지되지 않습니다.";
  }
  snapshot = { ...next, ready: true, storageError };
  emit();
}
const actions = {
  setRead: (id: string, value: boolean) =>
    update((s) => ({
      ...s,
      read: value
        ? [...new Set([...s.read, id])]
        : s.read.filter((x) => x !== id),
    })),
  toggleBookmark: (id: string) =>
    update((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(id)
        ? s.bookmarks.filter((x) => x !== id)
        : [...s.bookmarks, id],
    })),
  updatePreferences: (value: Partial<Preferences>) =>
    update((s) => ({ ...s, preferences: { ...s.preferences, ...value } })),
  markAllRead: (ids: string[]) =>
    update((s) => ({ ...s, read: [...new Set([...s.read, ...ids])] })),
};
type Store = Snapshot & typeof actions & { today: string };
const Context = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <Context.Provider
      value={{
        ...state,
        ...actions,
        today: state.preferences.demoMode ? DEMO_DATE : koreaToday(),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStore() {
  const value = useContext(Context);
  if (!value) throw Error("StoreProvider required");
  return value;
}
