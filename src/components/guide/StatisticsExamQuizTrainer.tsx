'use client';

import { QuestionJump, TrainerQuestion } from "./Practice";
import s from "./Practice.module.css";
import { useMemo, useState } from 'react';
import {
  STATISTICS_EXAM_LEVEL2_QUESTIONS,
  type StatisticsExamLevel2Question,
} from '@/data/statistics-exam-level2-questions';

type AreaFilter = 'すべて' | StatisticsExamLevel2Question['area'];
type DifficultyFilter = 'すべて' | StatisticsExamLevel2Question['difficulty'];

const areaOptions: AreaFilter[] = [
  'すべて',
  '記述統計',
  '確率',
  '確率分布',
  '推定',
  '仮説検定',
  '分散分析',
  'カイ二乗検定',
  '回帰分析',
  '時系列',
];

const difficultyOptions: DifficultyFilter[] = ['すべて', 'basic', 'standard', 'advanced'];

const difficultyLabels: Record<StatisticsExamLevel2Question['difficulty'], string> = {
  basic: '基礎',
  standard: '標準',
  advanced: '応用',
};

function percent(correct: number, answered: number) {
  if (answered <= 0) return 0;
  return Math.round((correct / answered) * 100);
}

export default function StatisticsExamQuizTrainer() {
  const [areaFilter, setAreaFilter] = useState<AreaFilter>('すべて');
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('すべて');
  const [categoryFilter, setCategoryFilter] = useState('すべて');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);

  const categories = useMemo(() => {
    const targetQuestions = STATISTICS_EXAM_LEVEL2_QUESTIONS.filter((question) => {
      const areaMatched = areaFilter === 'すべて' || question.area === areaFilter;
      const difficultyMatched = difficultyFilter === 'すべて' || question.difficulty === difficultyFilter;
      return areaMatched && difficultyMatched;
    });
    return ['すべて', ...Array.from(new Set(targetQuestions.map((question) => question.category))).sort((a, b) => a.localeCompare(b, 'ja'))];
  }, [areaFilter, difficultyFilter]);

  const filteredQuestions = useMemo(() => {
    return STATISTICS_EXAM_LEVEL2_QUESTIONS.filter((question) => {
      const areaMatched = areaFilter === 'すべて' || question.area === areaFilter;
      const difficultyMatched = difficultyFilter === 'すべて' || question.difficulty === difficultyFilter;
      const categoryMatched = categoryFilter === 'すべて' || question.category === categoryFilter;
      return areaMatched && difficultyMatched && categoryMatched;
    });
  }, [areaFilter, categoryFilter, difficultyFilter]);

  const currentQuestion = filteredQuestions[currentIndex] ?? filteredQuestions[0];
  const answerRate = percent(correct, answered);

  function resetPosition() {
    setCurrentIndex(0);
    setSelectedIndex(null);
  }

  function handleAreaChange(value: AreaFilter) {
    setAreaFilter(value);
    setCategoryFilter('すべて');
    resetPosition();
  }

  function handleDifficultyChange(value: DifficultyFilter) {
    setDifficultyFilter(value);
    setCategoryFilter('すべて');
    resetPosition();
  }

  function handleCategoryChange(value: string) {
    setCategoryFilter(value);
    resetPosition();
  }

  function answer(choiceIndex: number) {
    if (!currentQuestion || selectedIndex !== null) return;
    setSelectedIndex(choiceIndex);
    setAnswered((value) => value + 1);
    if (choiceIndex === currentQuestion.answerIndex) {
      setCorrect((value) => value + 1);
    }
  }

  function nextQuestion() {
    if (filteredQuestions.length === 0) return;
    setCurrentIndex((value) => (value + 1) % filteredQuestions.length);
    setSelectedIndex(null);
  }

  function restart() {
    setAreaFilter('すべて');
    setDifficultyFilter('すべて');
    setCategoryFilter('すべて');
    setCurrentIndex(0);
    setSelectedIndex(null);
    setAnswered(0);
    setCorrect(0);
  }

  return (
    <section className={s.trainer}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#1c3b2b]">Statistics Exam Level 2 Practice</p>
          <h2 className="mt-2 text-2xl font-bold text-[#1c3b2b]">統計検定2級 4択演習</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#1c3b2b]">
            公式問題の本文は使わず、頻出単元と問われ方を参考にしたオリジナル類題です。
            解いた後は、解法の方針、選択肢判定、関連ガイドで復習できます。
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 min-w-52 text-center text-sm">
          <div>
            <p className="text-xs font-bold text-[#1c3b2b]">回答数</p>
            <p className="mt-1 text-lg font-black text-[#1c3b2b]">{answered}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#1c3b2b]">正答数</p>
            <p className="mt-1 text-lg font-black text-[#1c3b2b]">{correct}</p>
          </div>
          <div>
            <p className="text-xs font-bold text-[#1c3b2b]">正答率</p>
            <p className="mt-1 text-lg font-black text-[#1c3b2b]">{answerRate}%</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[180px_180px_minmax(0,1fr)_auto] lg:items-end">
        <label className="block">
          <span className="text-sm font-bold text-[#1c3b2b]">単元</span>
          <select
            value={areaFilter}
            onChange={(event) => handleAreaChange(event.target.value as AreaFilter)}
          >
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-bold text-[#1c3b2b]">難易度</span>
          <select
            value={difficultyFilter}
            onChange={(event) => handleDifficultyChange(event.target.value as DifficultyFilter)}
          >
            {difficultyOptions.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty === 'すべて' ? difficulty : difficultyLabels[difficulty]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-bold text-[#1c3b2b]">テーマ</span>
          <select
            value={categoryFilter}
            onChange={(event) => handleCategoryChange(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={restart}
          className={s.next}
        >
          最初からやり直す
        </button>
      </div>

      {filteredQuestions.length === 0 || !currentQuestion ? (
        <p>条件に合う問題がありません。フィルタを変更してください。</p>
      ) : (
        <>
          <QuestionJump count={filteredQuestions.length} current={currentIndex}
            onJump={index => {
              if (index === currentIndex) return;
              setCurrentIndex(index);
              setSelectedIndex(null);
            }} />
          <TrainerQuestion key={currentQuestion.id} item={currentQuestion} number={currentIndex + 1}
            selected={selectedIndex} onAnswer={answer} onNext={nextQuestion}>
            <div className={s.metadata}>
              <span>{currentIndex + 1} / {filteredQuestions.length}</span>
              <span>{currentQuestion.area}</span>
              <span>{currentQuestion.category}</span>
              <span>{difficultyLabels[currentQuestion.difficulty]}</span>
              {currentQuestion.keywords?.map(keyword => <span key={keyword}>{keyword}</span>)}
            </div>
          </TrainerQuestion>
        </>
      )}
    </section>
  );
}
