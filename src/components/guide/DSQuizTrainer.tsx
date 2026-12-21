'use client';

import { QuestionJump, TrainerQuestion } from "./Practice";
import s from "./Practice.module.css";
import { useMemo, useState } from 'react';
import { DS_CERTIFICATION_QUESTIONS, type DSQuestionArea } from '@/data/ds-certification-questions';

const areaOptions: Array<'すべて' | DSQuestionArea> = ['すべて', '基盤', 'データサイエンス', 'データエンジニアリング', '価値創造'];

function percent(correct: number, answered: number) {
  if (answered <= 0) return 0;
  return Math.round((correct / answered) * 100);
}

export default function DSQuizTrainer() {
  const [areaFilter, setAreaFilter] = useState<'すべて' | DSQuestionArea>('すべて');
  const [categoryFilter, setCategoryFilter] = useState('すべて');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answered, setAnswered] = useState(0);
  const [correct, setCorrect] = useState(0);

  const categories = useMemo(() => {
    const targetQuestions =
      areaFilter === 'すべて'
        ? DS_CERTIFICATION_QUESTIONS
        : DS_CERTIFICATION_QUESTIONS.filter((question) => question.area === areaFilter);
    return ['すべて', ...Array.from(new Set(targetQuestions.map((question) => question.category))).sort((a, b) => a.localeCompare(b, 'ja'))];
  }, [areaFilter]);

  const filteredQuestions = useMemo(() => {
    return DS_CERTIFICATION_QUESTIONS.filter((question) => {
      const areaMatched = areaFilter === 'すべて' || question.area === areaFilter;
      const categoryMatched = categoryFilter === 'すべて' || question.category === categoryFilter;
      return areaMatched && categoryMatched;
    });
  }, [areaFilter, categoryFilter]);

  const currentQuestion = filteredQuestions[currentIndex] ?? filteredQuestions[0];
  const answerRate = percent(correct, answered);

  function resetPosition() {
    setCurrentIndex(0);
    setSelectedIndex(null);
  }

  function handleAreaChange(value: 'すべて' | DSQuestionArea) {
    setAreaFilter(value);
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

  function resetScore() {
    setAnswered(0);
    setCorrect(0);
    setSelectedIndex(null);
  }

  return (
    <section className={s.trainer}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#1c3b2b]">データ活用の基礎確認</p>
          <h2 className="mt-2 text-2xl font-bold text-[#1c3b2b]">DS発展の補助演習</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-[#1c3b2b]">
            統計・データ活用のオリジナル問題です。全試験範囲は網羅していません。領域はサイト独自の整理用分類です。関連ガイドと公式資料で補ってください。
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

      <div className="mt-6 grid gap-4 md:grid-cols-[220px_minmax(0,1fr)_auto] md:items-end">
        <label className="block">
          <span className="text-sm font-bold text-[#1c3b2b]">領域フィルタ</span>
          <select
            value={areaFilter}
            onChange={(event) => handleAreaChange(event.target.value as 'すべて' | DSQuestionArea)}
          >
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-sm font-bold text-[#1c3b2b]">カテゴリフィルタ</span>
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

        <button type="button" onClick={resetScore} className={s.next}>
          スコアをリセット
        </button>
      </div>

      {filteredQuestions.length === 0 || !currentQuestion ? (
        <p>該当する問題がありません。</p>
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
            </div>
          </TrainerQuestion>
        </>
      )}
    </section>
  );
}
