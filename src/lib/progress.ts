// Roadmap progress: which steps are done, which lessons are open, and what to suggest for today.
import { UNITS } from '../data/roadmap';
import type { Step, StepKind, Unit } from '../data/types';
import { getState, update, type State } from './store';

export const stepKey = (u: Unit, i: number) => `${u.id}:${i}`;
export const isDone = (u: Unit, i: number, s: State = getState()) => !!s.done[stepKey(u, i)];
export const doneCount = (u: Unit, s: State = getState()) => u.steps.filter((_, i) => isDone(u, i, s)).length;
export const unitDone = (u: Unit, s: State = getState()) => doneCount(u, s) === u.steps.length;

/** A lesson opens once the previous one has been finished (and stays open after that). */
export function isOpen(u: Unit, s: State = getState()) {
  return s.settings.openAll || UNITS[0] === u || !!s.unlocked[u.id];
}

/** The lesson to work on: the first open lesson that isn't finished. */
export function currentUnit(s: State = getState()): Unit | undefined {
  return UNITS.find((u) => isOpen(u, s) && !unitDone(u, s));
}

/** Content is reachable from the library when some open lesson uses it. */
export function contentOpen(kind: StepKind | StepKind[], ref: string, s: State = getState()) {
  const kinds = Array.isArray(kind) ? kind : [kind];
  return UNITS.some((u) => isOpen(u, s) && u.steps.some((st) => kinds.includes(st.kind) && st.ref === ref));
}

function afterChange(s: State, u: Unit) {
  if (u.steps.every((_, i) => s.done[stepKey(u, i)])) {
    const next = UNITS[UNITS.indexOf(u) + 1];
    if (next && !s.unlocked[next.id]) s.unlocked[next.id] = Date.now();
  }
}

/** Called when the user finishes something (a quiz, a drill, a recording…).
 *  Marks the first matching, not-yet-done step in an open lesson. Returns true if one was marked. */
export function completeStep(kind: StepKind, ref: string): boolean {
  const s = getState();
  for (const u of UNITS) {
    if (!isOpen(u, s)) continue;
    const i = u.steps.findIndex((st, k) => st.kind === kind && st.ref === ref && !isDone(u, k, s));
    if (i >= 0) {
      update((x) => {
        x.done[stepKey(u, i)] = Date.now();
        afterChange(x, u);
      });
      return true;
    }
  }
  return false;
}

/** Tap the circle in a lesson to tick or untick a step by hand (nothing is strict). */
export function toggleStep(u: Unit, i: number) {
  update((x) => {
    const k = stepKey(u, i);
    if (x.done[k]) delete x.done[k];
    else {
      x.done[k] = Date.now();
      afterChange(x, u);
    }
  });
}

/** True while an open lesson still has this content as an unfinished step. */
export function pending(kind: StepKind, ref: string, s: State = getState()) {
  return UNITS.some((u) => isOpen(u, s) && u.steps.some((st, i) => st.kind === kind && st.ref === ref && !isDone(u, i, s)));
}

/** For the "done" button: some lesson step with this content is done and none is still waiting. */
export function finished(kind: StepKind, ref: string, s: State = getState()) {
  const used = UNITS.some((u) => u.steps.some((st, i) => st.kind === kind && st.ref === ref && isDone(u, i, s)));
  return used && !pending(kind, ref, s);
}

const GROUP: Record<StepKind, number> = { vocab: 0, sound: 0, script: 1, phrases: 1, dialog: 1, email: 1, record: 1, shadow: 2 };

/** Up to 3 suggestions from the current lesson: one vocab/pronunciation, one speaking, one shadowing when possible. */
export function todayPicks(s: State = getState()): { unit: Unit; i: number; step: Step }[] {
  const u = currentUnit(s);
  if (!u) return [];
  const left = u.steps.map((step, i) => ({ unit: u, i, step })).filter((x) => !isDone(u, x.i, s));
  const picks: typeof left = [];
  for (const g of [0, 1, 2]) {
    const x = left.find((y) => GROUP[y.step.kind] === g);
    if (x) picks.push(x);
  }
  for (const x of left) if (picks.length < 3 && !picks.includes(x)) picks.push(x);
  return picks.sort((a, b) => a.i - b.i);
}

/** A gentle nudge: about a month since the last recording (only once there is one). */
export function recordingDue(s: State = getState()) {
  if (!s.recs.length) return false;
  const last = Math.max(...s.recs.map((r) => r.at));
  return Date.now() - last > 28 * 86400000;
}
