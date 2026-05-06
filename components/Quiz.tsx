"use client";

import { useState } from "react";
import { QuizQuestion } from "@/lib/lessons";

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

export default function Quiz({ questions, onComplete }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
  };

  const handleCheck = () => {
    if (!selectedOption) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setIsAnswered(true);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setShowFeedback(false);
    } else {
      onComplete(score + (selectedOption === currentQuestion.correctAnswer ? 1 : 0));
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold font-outfit mb-4">
          {currentQuestion.question}
        </h2>
        <div className="grid grid-cols-1 gap-4">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOption === option;
            const isCorrect = isAnswered && option === currentQuestion.correctAnswer;
            const isWrong = isAnswered && isSelected && option !== currentQuestion.correctAnswer;

            return (
              <button
                key={option}
                onClick={() => handleOptionSelect(option)}
                disabled={isAnswered}
                className={`p-4 text-left rounded-2xl border-2 transition-all font-medium ${
                  isSelected && !isAnswered
                    ? "border-primary bg-primary/5 text-primary"
                    : isCorrect
                    ? "border-green-500 bg-green-50 text-green-700"
                    : isWrong
                    ? "border-red-500 bg-red-50 text-red-700"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between items-center h-16">
        {showFeedback ? (
          <div className="flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4">
            <span className={`text-lg font-bold ${
              selectedOption === currentQuestion.correctAnswer ? "text-green-600" : "text-red-600"
            }`}>
              {selectedOption === currentQuestion.correctAnswer ? "¡Excelente! 🎉" : "¡Incorrecto, sigue intentando!"}
            </span>
            <button
              onClick={handleNext}
              className="btn-primary"
            >
              {currentQuestionIndex < questions.length - 1 ? "Siguiente Pregunta" : "Finalizar Cuestionario"}
            </button>
          </div>
        ) : (
          <button
            onClick={handleCheck}
            disabled={!selectedOption}
            className={`w-full py-4 rounded-2xl font-bold transition-all ${
              selectedOption
                ? "bg-primary text-white shadow-lg active:scale-95"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Comprobar Respuesta
          </button>
        )}
      </div>
    </div>
  );
}
