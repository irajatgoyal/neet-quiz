import React from 'react';
import { useQuiz } from '../context/QuizContext';

export const Question: React.FC = () => {
  const { state, selectAnswer } = useQuiz();
  const currentQuestion = state.questions[state.currentQuestionIndex];
  const selectedAnswer = state.selectedAnswers[state.currentQuestionIndex];

  if (!currentQuestion) return null;

  return (
    <div style={{
      width: '100%',
      maxWidth: '600px',
      margin: '0 auto',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      padding: '32px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#1976d2' }}>
          Question {state.currentQuestionIndex + 1} of {state.questions.length}
        </span>
        <span style={{
          fontSize: '12px',
          backgroundColor: '#f3e5f5',
          color: '#7b1fa2',
          padding: '4px 12px',
          borderRadius: '20px'
        }}>
          {currentQuestion.subject}
        </span>
      </div>

      <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '32px' }}>
        {currentQuestion.question}
      </h2>

      <div style={{ marginBottom: '32px' }}>
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => selectAnswer(index)}
            style={{
              width: '100%',
              padding: '16px',
              marginBottom: '12px',
              textAlign: 'left',
              borderRadius: '8px',
              border: `2px solid ${selectedAnswer === index ? '#1976d2' : '#ddd'}`,
              backgroundColor: selectedAnswer === index ? '#e3f2fd' : 'white',
              cursor: 'pointer',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
            onMouseEnter={(e) => {
              if (selectedAnswer !== index) {
                e.currentTarget.style.borderColor = '#1976d2';
              }
            }}
            onMouseLeave={(e) => {
              if (selectedAnswer !== index) {
                e.currentTarget.style.borderColor = '#ddd';
              }
            }}
          >
            <div style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              border: `2px solid ${selectedAnswer === index ? '#1976d2' : '#999'}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: selectedAnswer === index ? '#1976d2' : 'white'
            }}>
              {selectedAnswer === index && <span style={{ color: 'white', fontWeight: 'bold' }}>✓</span>}
            </div>
            <span style={{ color: '#333', fontWeight: '500' }}>{option}</span>
          </button>
        ))}
      </div>

      <div style={{ textAlign: 'right', fontSize: '14px', color: '#666' }}>
        Current Score: <span style={{ fontWeight: 'bold', color: '#1976d2' }}>{state.score}/{state.questions.length}</span>
      </div>
    </div>
  );
};