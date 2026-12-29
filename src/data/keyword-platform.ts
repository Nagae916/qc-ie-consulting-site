import type { TermQuiz } from "./term-hierarchy";
export type CertId = keyof typeof import("./certifications.json");

export type KeywordSupplement = {
  practicalPoints: [string, string, string];
  dialogue: { kyu: string; ai: string };
  birdEyeTakeaway: string;
};

// A standalone glossary entry with a single exchange, without a full lesson.
export type KeywordBrief = KeywordSupplement & {
  skillTree?: { id: string; role: import("./term-hierarchy").RelationKind }[];
  certifications: { certId: CertId }[];
};

// A future catalog term may be referenced before it has a canonical URL.
export type FutureTerm = {termId:string; label:string};
export type TreeRef = string | FutureTerm;

type Segment = { label: string; value?: number; kind?: "run" | "repair" };
export type DialogueFigure = { asset: string; alt: string; caption?: string };
type Exchange = { perspective?: string; cueQuestion: string; questionConclusion?: string; aiAnswer: string; answerLink?: { label: string; href: string }; questionFigure?: DialogueFigure; answerFigure?: DialogueFigure; points?: string[] };

export type KeywordPlatform = {
  format?: "compact";
  chapterId?: string;
  skillTree?: {
    routes: { sources: TreeRef[]; relation: string; targets: TreeRef[] }[];
    note?: string;
  };
  term: string;
  english: string;
  reading?: string;
  alias?: string[];
  formalDefinition: string;
  definitionComparisons?: [term: string, meaning: string][];
  definitionSource?: string;
  plainSummary: string;
  workbench?:
    | "control-chart"
    | "inventory-optimization"
    | "smed"
    | "bullwhip-effect"
    | "process-capability"
    | "oee"
    | "cost-of-quality"
    | "mtbf"
    | "mttr"
    | "safety-stock"
    | "xyz-analysis"
    | "mean-median-mode"
    | "kanban"
    | "variance-std-dev"
    | "coefficient-of-variation"
    | "boxplot-five-number"
    | "safety-risk-assessment"
    | "frequency-severity-rate"
    | "histogram"
    | "pareto-chart";
  inventory?: { kind: "eoq" | "reorder-point" | "periodic-review"; guide: string };
  tableHeadings?: [string,string,string,string];
  atlas?: {label:string; nodes:{label:string;href?:string;termId?:string}[]}[];
  comparison?: [label: string, target: string, meaning: string, unit: string, href: string | null][];
  certifications: { certId: CertId }[];
  diagram: {
    lead: string;
    formula?: string;
  } & (
    | { kind: "motion" }
    | { kind: "illustration"; asset: string; alt?: string }
    | { kind: "flow" | "timeline"; segments: Segment[]; unit?: string }
    | { kind: "mean-bars"; segments: (Segment & { value: number })[]; unit: string; meanLabel?: string; axisLabel: string }
  );
  dialogueLead?: string;
  dialogue: [Exchange, Exchange];
  quizzes: [TermQuiz] | [TermQuiz, TermQuiz] | [TermQuiz, TermQuiz, TermQuiz];
  practice?: string[];
  practiceAnchors?: (string | null)[];
  related: { prerequisites: string[]; extensions: string[] };
  simulator?: {
    formulaId: "availability";
    parameters: {
      id: "mtbf" | "mttr";
      label: string;
      min: number;
      max: number;
      step: number;
      initial: number;
      unit: string;
    }[];
    presets: { label: string; mtbf: number; mttr: number }[];
    guide: string;
    note: string;
  };
};
