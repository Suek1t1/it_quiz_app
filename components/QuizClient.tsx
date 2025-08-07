'use client';

import { useState } from 'react';
import Link from 'next/link';

type Question = {
  id: number;
  question_text: string;
  options: string[];
  correct_answer: string;
};

type Props = {
  questions: Question[];
  chapter: string;
};

export default function QuizClient({ questions, chapter }: Props) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const isQuizFinished = currentQuestionIndex >= questions.length;

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
    setIsAnswered(true);
    if (answer === questions[currentQuestionIndex].correct_answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  if (isQuizFinished) {
    return (
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">クイズ終了！</h2>
        <p className="text-xl mb-6">
          あなたのスコアは: <span className="font-bold text-blue-600">{score} / {questions.length}</span> です。
        </p>
        <Link href="/" className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
          章選択に戻る
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div>
      <div className="mb-4 text-sm text-gray-500">
        問題 {currentQuestionIndex + 1} / {questions.length}
      </div>
      <h2 className="text-xl md:text-2xl font-semibold mb-6 whitespace-pre-line">
        {currentQuestion.question_text}
      </h2>
      <div className="space-y-4">
        {currentQuestion.options.map((option) => {
          const isCorrect = option === currentQuestion.correct_answer;
          const isSelected = option === selectedAnswer;

          let buttonClass = 'w-full p-4 border rounded-lg text-left transition-colors duration-200';
          if (isAnswered) {
            if (isCorrect) {
              buttonClass += ' bg-green-200 border-green-400';
            } else if (isSelected) {
              buttonClass += ' bg-red-200 border-red-400';
            } else {
               buttonClass += ' bg-gray-100';
            }
          } else {
            buttonClass += ' bg-white hover:bg-gray-100';
          }

          return (
            <button key={option} onClick={() => handleAnswer(option)} disabled={isAnswered} className={buttonClass}>
              {option}
            </button>
          );
        })}
      </div>
      {isAnswered && (
        <div className="mt-6 text-center">
          <button onClick={handleNextQuestion} className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600">
            次の問題へ
          </button>
        </div>
      )}
    </div>
  );
}