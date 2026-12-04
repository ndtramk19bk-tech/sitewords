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
