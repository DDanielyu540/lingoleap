import { VOCAB } from "@/data/vocab";
import { todayStr, type ProgressState } from "./progress";

export function vocabDueIds(state: ProgressState, today = todayStr()): string[] {
  return VOCAB.filter((w) => {
    const p = state.vocab[w.id];
    return !!p && p.due <= today;
  }).map((w) => w.id);
}

export function vocabNewIds(state: ProgressState): string[] {
  return VOCAB.filter((w) => !state.vocab[w.id]).map((w) => w.id);
}

export function vocabMasteredIds(state: ProgressState): string[] {
  return VOCAB.filter((w) => (state.vocab[w.id]?.box ?? 0) >= 4).map((w) => w.id);
}

/**
 * Review queue: words due today (lowest box first), then unseen words,
 * then the weakest seen words as filler when everything is up to date.
 */
export function buildVocabQueue(state: ProgressState, size = 10, today = todayStr()): string[] {
  const due = vocabDueIds(state, today).sort(
    (a, b) =>
      state.vocab[a].box - state.vocab[b].box ||
      state.vocab[a].due.localeCompare(state.vocab[b].due),
  );
  const fresh = vocabNewIds(state);
  const picked: string[] = [];
  const add = (id: string) => {
    if (picked.length < size && !picked.includes(id)) picked.push(id);
  };
  due.forEach(add);
  fresh.forEach(add);
  if (picked.length < size) {
    const filler = VOCAB.filter((w) => state.vocab[w.id] && !picked.includes(w.id)).sort(
      (a, b) => state.vocab[a.id].box - state.vocab[b.id].box,
    );
    filler.forEach((w) => add(w.id));
  }
  return picked;
}
