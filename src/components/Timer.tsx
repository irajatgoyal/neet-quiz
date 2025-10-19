import React, { useState, useEffect } from 'react';
import { useQuiz } from '../context/QuizContext';

interface TimerProps {
  onTimeUp: () => void;
}

export const Timer: React.FC<TimerProps> = ({ onTimeUp }) => {
  const { state } = useQuiz();
  const [timeLeft, setTimeLeft] = useState(state.timePerQuestion);

  useEffect(() => {
    setTimeLeft(state.timePerQuestion);
  }, [state.currentQuestionIndex, state.timePerQuestion]);

  useEffect(() => {
    if (!state.isQuizStarted || state.isQuizCompleted) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onTimeUp();
          return state.timePerQuestion;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.isQuizStarted, state.isQuizCompleted, state.currentQuestionIndex, onTimeUp, state.timePerQuestion]);

  const percentage = (timeLeft / state.timePerQuestion) * 100;
  const isWarning = percentage < 25;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
      <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#666' }}>Time Left</div>
      <div style={{
        width: '100px',
        height: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        fontSize: '24px',
        fontWeight: 'bold',
        backgroundColor: isWarning ? '#fee' : '#e3f2fd',
        color: isWarning ? '#d32f2f' : '#1976d2',
      }}>
        {timeLeft}s
      </div>
      <div style={{
        width: '100%',
        backgroundColor: '#ddd',
        borderRadius: '10px',
        height: '8px',
        overflow: 'hidden'
      }}>
        <div
          style={{
            height: '100%',
            backgroundColor: isWarning ? '#d32f2f' : '#1976d2',
            width: `${percentage}%`,
            transition: 'width 0.3s'
          }}
        />
      </div>
    </div>
  );
};