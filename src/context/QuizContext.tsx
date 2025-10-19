import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Question, QuizState, QuizResult, AnswerDetail } from '../types/quiz';
import { quizQuestions } from '../data/questions';

interface QuizContextType {
  state: QuizState;
  startQuiz: () => void;
  selectAnswer: (answerIndex: number) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  endQuiz: () => void;
  restartQuiz: () => void;
  getResults: () => QuizResult;
}

const QuizContext = createContext<QuizContextType | undefined>(undefined);

const initialState: QuizState = {
  questions: quizQuestions,
  currentQuestionIndex: 0,
  score: 0,
  selectedAnswers: Array(quizQuestions.length).fill(null),
  timePerQuestion: 30,
  isQuizStarted: false,
  isQuizCompleted: false,
};

export const QuizProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<QuizState>(initialState);

  const startQuiz = () => {
    setState(prev => ({
      ...prev,
      isQuizStarted: true,
      currentQuestionIndex: 0,
      score: 0,
      selectedAnswers: Array(prev.questions.length).fill(null),
    }));
  };

  const selectAnswer = (answerIndex: number) => {
    setState(prev => {
      const newSelectedAnswers = [...prev.selectedAnswers];
      newSelectedAnswers[prev.currentQuestionIndex] = answerIndex;

      const isCorrect = answerIndex === prev.questions[prev.currentQuestionIndex].correctAnswer;
      const newScore = isCorrect ? prev.score + 1 : prev.score;

      return {
        ...prev,
        selectedAnswers: newSelectedAnswers,
        score: newScore,
      };
    });
  };

  const nextQuestion = () => {
    setState(prev => {
      if (prev.currentQuestionIndex < prev.questions.length - 1) {
        return {
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex + 1,
        };
      }
      return prev;
    });
  };

  const previousQuestion = () => {
    setState(prev => {
      if (prev.currentQuestionIndex > 0) {
        return {
          ...prev,
          currentQuestionIndex: prev.currentQuestionIndex - 1,
        };
      }
      return prev;
    });
  };

  const endQuiz = () => {
    setState(prev => ({
      ...prev,
      isQuizCompleted: true,
    }));
  };

  const restartQuiz = () => {
    setState(initialState);
  };

  const getResults = (): QuizResult => {
    const correctAnswers = state.selectedAnswers.filter(
      (answer, index) => answer === state.questions[index].correctAnswer
    ).length;

    const answers: AnswerDetail[] = state.questions.map((question, index) => ({
      questionId: question.id,
      question: question.question,
      selectedAnswer: state.selectedAnswers[index] !== null ? question.options[state.selectedAnswers[index]!] : null,
      correctAnswer: question.options[question.correctAnswer],
      isCorrect: state.selectedAnswers[index] === question.correctAnswer,
    }));

    return {
      totalQuestions: state.questions.length,
      correctAnswers,
      wrongAnswers: state.questions.length - correctAnswers,
      score: correctAnswers,
      percentage: Math.round((correctAnswers / state.questions.length) * 100),
      timeSpent: 0,
      answers,
    };
  };

  const value: QuizContextType = {
    state,
    startQuiz,
    selectAnswer,
    nextQuestion,
    previousQuestion,
    endQuiz,
    restartQuiz,
    getResults,
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
};

export const useQuiz = () => {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error('useQuiz must be used within QuizProvider');
  }
  return context;
};