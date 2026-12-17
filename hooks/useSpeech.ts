import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useProgress } from "@/state/progress";

export function useSpeech() {
  const { state } = useProgress();
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const settingsRef = useRef(state.settings);
  settingsRef.current = state.settings;

  useEffect(() => {
    if (!supported) return;
    const load = () => {
      const list = window.speechSynthesis
        .getVoices()
        .filter((v) => v.lang.toLowerCase().startsWith("en"));
      if (list.length) setVoices(list);
    };
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, [supported]);

  const pickVoice = useCallback((list: SpeechSynthesisVoice[]) => {
    const pref = settingsRef.current.ttsVoice;
    if (pref) {
      const chosen = list.find((v) => v.voiceURI === pref);
      if (chosen) return chosen;
    }
    return (
      list.find((v) => /en[-_]US/i.test(v.lang) && /google/i.test(v.name)) ??
      list.find((v) => /en[-_]US/i.test(v.lang)) ??
      list.find((v) => /en[-_]GB/i.test(v.lang)) ??
      list[0] ??
      null
    );
  }, []);

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setSpeakingKey(null);
  }, [supported]);

  const speak = useCallback(
    (key: string, text: string, opts?: { rate?: number }) => {
      if (!supported) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voice = pickVoice(voices);
      if (voice) {
        u.voice = voice;
        u.lang = voice.lang;
      } else {
        u.lang = "en-US";
      }
      u.rate = opts?.rate ?? settingsRef.current.ttsRate ?? 0.9;
      u.onend = () => setSpeakingKey((k) => (k === key ? null : k));
      u.onerror = () => setSpeakingKey((k) => (k === key ? null : k));
      setSpeakingKey(key);
      window.speechSynthesis.speak(u);
    },
    [supported, voices, pickVoice],
  );

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel();
    };
  }, [supported]);

  return useMemo(
    () => ({ supported, voices, speakingKey, speak, stop }),
    [supported, voices, speakingKey, speak, stop],
  );
}
