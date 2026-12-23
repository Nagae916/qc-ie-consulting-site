// src/components/guide/registry.client.ts
'use client';

import type React from 'react';
import dynamic from 'next/dynamic';
const ReliabilityTimeline = dynamic(() => import('./ReliabilityTimeline'));
const MachineInterval = dynamic(() => import('./MachineInterval'));
const WorkshopLight = dynamic(() => import('./MachineInterval').then(module => module.Bulb));
const TermExample = dynamic(() => import('./TermExample'));
import TermLink from './TermLink';
const GuideQuiz = dynamic(() => import('./GuideQuiz'));
import EngineeringLearningMap from './EngineeringLearningMap';
import IssueDecompositionMatrix from './IssueDecompositionMatrix';
const AnswerStructureBuilder = dynamic(() => import('./AnswerStructureBuilder'));
import FirstExamRoadmap from './FirstExamRoadmap';
import SecondExamRoadmap from './SecondExamRoadmap';
import StatLearningMap from './StatLearningMap';
const QcLearningMap = dynamic(() => import('./QcLearningMap'));
const DescriptiveStatsExplorer = dynamic(() => import('./DescriptiveStatsExplorer'), { ssr: false });
const DSQuizTrainer = dynamic(() => import('./DSQuizTrainer'), { ssr: false });
const EngineerKeywordMap = dynamic(() => import('./EngineerKeywordMap'), { ssr: false });
const PastExamTrendMap = dynamic(() => import('./PastExamTrendMap'));
const DataTypesExplorer = dynamic(() => import('./DataTypesExplorer'), { ssr: false });
const HistogramExplorer = dynamic(() => import('./HistogramExplorer'), { ssr: false });
const ANOVAVarianceExplorer = dynamic(() => import('./ANOVAVarianceExplorer'), { ssr: false });
const ANCOVAAdjustmentExplorer = dynamic(() => import('./ANCOVAAdjustmentExplorer'), { ssr: false });
const MMRMRepeatedMeasuresExplorer = dynamic(() => import('./MMRMRepeatedMeasuresExplorer'), { ssr: false });
const StatisticsExamLevel2Map = dynamic(() => import('./StatisticsExamLevel2Map'), { ssr: false });
const StatisticsExamQuizTrainer = dynamic(() => import('./StatisticsExamQuizTrainer'), { ssr: false });
const ModelAnswerExamples = dynamic(() => import('./ModelAnswerExamples'), { ssr: false });
const PSISimulator = dynamic(() => import('./PSISimulator'), { ssr: false });
const RequiredIWorksheet = dynamic(() => import('./RequiredIWorksheet'), { ssr: false });
const AnswerWorksheetGuide = dynamic(() => import('./AnswerWorksheetGuide'), { ssr: false });
import AnswerFrameGuide from './AnswerFrameGuide';
import ProblemMatrix from './ProblemMatrix';
import {
  ReviewSteps,
} from './EditorialLearning';

/**
 * asDefault:
 * - default / named の差異を吸収して、必ず { default: Component } 形式で返す互換ヘルパ
 * - まず default を優先し、無ければ named 指定、最後にモジュール全体を保険として返す
 */
const asDefault = async <T extends Record<string, any>>(
  modPromise: Promise<T>,
  named?: keyof T
): Promise<{ default: React.ComponentType<any> }> => {
  const m = await modPromise;
  return {
    default: (m as any).default ?? (named ? (m as any)[named] : undefined) ?? (m as any),
  };
};

/**
 * 動的ウィジェットのレジストリ
 * - MDX 側は <Quiz/>, <ControlChart/>, <AvailabilitySimulator/>, <OCSimulator/>, <ChiSquareGuide/> と **タグだけ**を書く
 * - ここに列挙したキー名と MDX タグ名を一致させる
 * - dynamic import は SSR 無効（{ ssr:false }）
 */
export const GUIDE_COMPONENTS = {
  ExperimentDialogue: dynamic(() => import('./ExperimentDialogue')),
  StatisticsDialogue: dynamic(() => import('./StatisticsDialogue')),
  StandardErrorDialogue: dynamic(() => import('./StandardErrorDialogue')),
  CovarianceDialogue: dynamic(() => import('./CovarianceDialogue')),
  DialogueBubble: dynamic(() => import('./DialogueSheet').then(m => m.DialogueBubble)),
  PracticeProblem: dynamic(() => import('./Practice').then(m => m.PracticeProblem)),
  PracticeHint: dynamic(() => import('./Practice').then(m => m.PracticeHint)),
  PracticeAnswer: dynamic(() => import('./Practice').then(m => m.PracticeAnswer)),
  BoardRow: dynamic(() => import('./Practice').then(m => m.BoardRow)),
  LessonFormula: dynamic(() => import('../keyword/LessonFormula')),
  TermLink,
  ReliabilityTimeline,
  MachineInterval,
  WorkshopLight,
  TermExample,
  GuideQuiz,
  EngineeringLearningMap,
  IssueDecompositionMatrix,
  AnswerStructureBuilder,
  PastExamTrendMap,
  FirstExamRoadmap,
  SecondExamRoadmap,
  StatLearningMap,
  QcLearningMap,
  DescriptiveStatsExplorer,
  DSQuizTrainer,
  EngineerKeywordMap,
  DataTypesExplorer,
  HistogramExplorer,
  ANOVAVarianceExplorer,
  ANCOVAAdjustmentExplorer,
  MMRMRepeatedMeasuresExplorer,
  StatisticsExamLevel2Map,
  StatisticsExamQuizTrainer,
  ModelAnswerExamples,
  PSISimulator,
  RequiredIWorksheet,
  AnswerWorksheetGuide,
  AnswerFrameGuide,
  ProblemMatrix,
  ReviewSteps,
  // ファイルパスをコメントで明記し、人的ミスを予防

  // /src/components/guide/Quiz.tsx（named export: Quiz）
  Quiz: dynamic(() => asDefault(import('./Quiz'), 'Quiz'), { ssr: false }),

  // /src/components/guide/ControlChart.tsx（default export想定）
  ControlChart: dynamic(() => asDefault(import('./ControlChart')), { ssr: false }),

  // /src/components/guide/AvailabilitySimulator.tsx（default）
  AvailabilitySimulator: dynamic(() => asDefault(import('./AvailabilitySimulator')), { ssr: false }),

  // Keep the controls in the initial HTML without bundling Chart.js into MDX.
  DistributionDialogue: dynamic(() => import('./DistributionDialogue')),
  ProductionDialogue: dynamic(() => import('./ProductionDialogue')),
  IndustrialStatistics: dynamic(() => import('./IndustrialStatistics')),
  OCSimulator: dynamic(() => import('./OCSimulator')),

  // /src/components/guide/ChiSquareGuide.tsx（default）
  ChiSquareGuide: dynamic(() => asDefault(import('./ChiSquareGuide')), { ssr: false }),
} as const;

/** MDX に渡すための緩い辞書型（default/named 差異は asDefault で吸収） */
export type GuideComponentMap = Record<string, React.ComponentType<any>>;

/** 必要に応じて利用：レジストリのキー型 */
export type GuideComponentKeys = keyof typeof GUIDE_COMPONENTS;
