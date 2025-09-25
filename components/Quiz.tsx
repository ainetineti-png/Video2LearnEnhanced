import React, { useState } from 'react';
import type { QuizQuestion } from '../types';

interface QuizProps {
  questions: QuizQuestion[];
}

type AnswerState = 'unanswered' | 'correct' | 'incorrect';

export const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>('unanswered');
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  if (!questions || questions.length === 0) {
    return <p className="text-slate-400">No quiz available for this video.</p>;
  }

  const handleAnswerSelect = (option: string) => {
    if (answerState !== 'unanswered') return;

    setSelectedAnswer(option);
    const currentQuestion = questions[currentQuestionIndex];
    if (option === currentQuestion.correctAnswer) {
      setAnswerState('correct');
      setScore(score + 1);
    } else {
      setAnswerState('incorrect');
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setAnswerState('unanswered');
      setSelectedAnswer(null);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
    }
  };
  
  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswerState('unanswered');
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="text-center bg-slate-800 p-6 rounded-lg">
        <h3 className="text-2xl font-bold mb-2 text-green-400">Quiz Complete!</h3>
        <p className="text-xl text-slate-300 mb-4">
          Your score: <span className="font-bold">{score}</span> / <span className="font-bold">{questions.length}</span>
        </p>
        <button onClick={handleRestart} className="px-6 py-2 bg-sky-600 rounded-md hover:bg-sky-700 transition-colors">
          Play Again
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  return (
    <div>
      <p className="text-sm text-slate-400 mb-2">Question {currentQuestionIndex + 1} of {questions.length}</p>
      <h3 className="text-xl font-semibold mb-4 text-slate-100">{currentQuestion.question}</h3>
      <div className="grid grid-cols-1 gap-3">
        {currentQuestion.options.map((option) => {
          const isCorrect = option === currentQuestion.correctAnswer;
          const isSelected = option === selectedAnswer;
          
          let buttonClass = "p-3 w-full text-left rounded-md transition-all duration-200 border-2 border-slate-600 bg-slate-700 hover:bg-slate-600";
          if (answerState !== 'unanswered') {
            if (isCorrect) {
              buttonClass = "p-3 w-full text-left rounded-md border-2 border-green-500 bg-green-900/50 scale-105";
            } else if (isSelected && !isCorrect) {
              buttonClass = "p-3 w-full text-left rounded-md border-2 border-red-500 bg-red-900/50";
            } else {
              buttonClass += " opacity-50 cursor-not-allowed";
            }
          }

          return (
            <button key={option} onClick={() => handleAnswerSelect(option)} disabled={answerState !== 'unanswered'} className={buttonClass}>
              {option}
            </button>
          );
        })}
      </div>
      {answerState !== 'unanswered' && (
        <div className="mt-4 p-4 rounded-lg bg-slate-800/70 border border-slate-700 animate-fade-in">
          <p className={`font-bold ${answerState === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
            {answerState === 'correct' ? 'Correct!' : 'Incorrect.'}
          </p>
          <p className="text-slate-300 text-sm mt-1">{currentQuestion.explanation}</p>
          <button onClick={handleNextQuestion} className="mt-4 w-full px-4 py-2 bg-sky-600 rounded-md hover:bg-sky-700 transition-colors">
            {currentQuestionIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
          </button>
        </div>
      )}
       <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
    `}</style>
    </div>
  );
};