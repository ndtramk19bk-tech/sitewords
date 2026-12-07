export type Word = {
  id: string;
  deck: string;
  en: string;
  ipa: string;
  pos: string;
  vi: string;
  ex: string;
  exVi: string;
  custom?: boolean;
};

export type Deck = {
  id: string;
  title: string;
  vi: string;
  group: 'tech' | 'office' | 'mine';
};

/** [en, ipa, pos, vi, example, example in Vietnamese] */
export type Row = [string, string, string, string, string, string];

/* ---------- roadmap content ---------- */

/** Pronunciation lesson. pairs: minimal pairs drill; stress: pick the stressed syllable; linking: listen & repeat. */
export type Sound = {
  id: string;
  title: string;
  kind: 'pairs' | 'stress' | 'linking';
  how: string[]; // Vietnamese explanation, one point per line
  pairs?: [string, string][];
  stress?: [string, string[], number][]; // word, syllables, stressed index
  phrases?: [string, string][]; // linking: [written, how it sounds]
  sentences: string[];
};

export type Script = { id: string; title: string; en: string; about: string; text: string };
export type Email = { id: string; title: string; task: string; subject: string; body: string };
export type Passage = { id: string; title: string; vi: string; sentences: string[] };
export type RecTopic = { id: string; title: string; prompt: string; minutes: number; points: string[] };

export type StepKind = 'vocab' | 'sound' | 'script' | 'shadow' | 'phrases' | 'dialog' | 'email' | 'record';
export type Step = { kind: StepKind; ref: string };
export type Unit = { id: string; title: string; when: string; goal: string; steps: Step[]; tip?: string };
export type Phase = { id: string; title: string; months: string; goal: string; units: Unit[] };

export type Phrase = { en: string; vi: string; kw?: string[] };
export type Line = { who: 'A' | 'B'; en: string; vi: string };
export type Scenario = {
  id: string;
  title: string;
  en: string;
  aName: string;
  phrases: Phrase[];
  dialog: Line[];
};
