import React from 'react';
import { useQuiz } from '../context/QuizContext';

export const Results: React.FC = () => {
  const { state, getResults, restartQuiz } = useQuiz();
  const results = getResults();

  const getPerformanceMessage = () => {
    if (results.percentage >= 80) return "Excellent! 🎉";
    if (results.percentage >= 60) return "Good Job! 👍";
    if (results.percentage >= 40) return "Keep Practicing! 💪";
    return "Review the concepts! 📚";
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '600px',
      margin: '0 auto',
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      padding: '32px',
      textAlign: 'center'
    }}>
      <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>Quiz Completed! 🎊</h1>
      <p style={{ color: '#666', fontSize: '18px', marginBottom: '32px' }}>{getPerformanceMessage()}</p>

      <div style={{
        width: '160px',
        height: '160px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #1976d2, #7b1fa2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        margin: '0 auto 32px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
      }}>
        <div style={{ fontSize: '40px', fontWeight: 'bold' }}>{results.percentage}%</div>
        <div style={{ fontSize: '14px' }}>{results.correctAnswers}/{results.totalQuestions}</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        <div style={{ backgroundColor: '#f1f8e9', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4caf50' }}>{results.correctAnswers}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>Correct</div>
        </div>
        <div style={{ backgroundColor: '#ffebee', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#d32f2f' }}>{results.wrongAnswers}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>Wrong</div>
        </div>
        <div style={{ backgroundColor: '#e3f2fd', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1976d2' }}>{results.totalQuestions}</div>
          <div style={{ fontSize: '12px', color: '#666' }}>Total</div>
        </div>
      </div>

      <div style={{
        marginBottom: '32px',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        padding: '16px',
        maxHeight: '300px',
        overflowY: 'auto'
      }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '16px', textAlign: 'left' }}>Review Your Answers</h3>
        <div style={{ textAlign: 'left' }}>
          {results.answers.map((answer, index) => (
            <div
              key={index}
              style={{
                padding: '12px',
                marginBottom: '8px',
                borderLeft: `4px solid ${answer.isCorrect ? '#4caf50' : '#d32f2f'}`,
                backgroundColor: answer.isCorrect ? '#f1f8e9' : '#ffebee',
                borderRadius: '4px'
              }}
            >
              <p style={{ fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>Q{index + 1}: {answer.question}</p>
              <p style={{ fontSize: '14px', marginBottom: '4px' }}>
                <span style={{ fontWeight: 'bold' }}>Your Answer:</span> {answer.selectedAnswer || 'Not answered'}
              </p>
              {!answer.isCorrect && (
                <p style={{ fontSize: '14px', color: '#4caf50' }}>
                  <span style={{ fontWeight: 'bold' }}>Correct Answer:</span> {answer.correctAnswer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={restartQuiz}
        style={{
          backgroundColor: '#1976d2',
          color: 'white',
          fontWeight: 'bold',
          padding: '12px 32px',
          borderRadius: '8px',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1565c0'}
        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1976d2'}
      >
        Restart Quiz
      </button>
    </div>
  );
};