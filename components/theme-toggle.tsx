"use client";

import { useEffect, useSyncExternalStore } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";

const STORAGE_KEY = "theme";
const CHANGE_EVENT = "portfolio-theme-change";
let sessionTheme: "light" | "dark" = "light";

function getTheme() {
  try { return window.localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light"; }
  catch { return sessionTheme; }
}

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);

  const dark = theme === "dark";
  function toggle() {
    const next = dark ? "light" : "dark";
    sessionTheme = next;
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* use the session preference */ }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }

  return <button className="theme-toggle" type="button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={dark} onClick={toggle}>
    {dark ? <HiOutlineSun aria-hidden="true" /> : <HiOutlineMoon aria-hidden="true" />}
  </button>;
}
