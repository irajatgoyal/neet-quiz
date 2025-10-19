import React, { useState } from 'react';
import { useQuiz } from '../context/QuizContext';
import { Question } from './Question';
import { Timer } from './Timer';
import { Results } from './Results';

export const QuizContainer: React.FC = () => {
  const { state, startQuiz, nextQuestion, previousQuestion, endQuiz } = useQuiz();
  const [showInstructions, setShowInstructions] = useState(true);

  if (!state.isQuizStarted && showInstructions) {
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
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: '#333', marginBottom: '16px' }}>NEET Quiz 📚</h1>
        <p style={{ color: '#666', fontSize: '16px', marginBottom: '24px' }}>Test your knowledge with our comprehensive NEET practice quiz!</p>

        <div style={{
          backgroundColor: '#e3f2fd',
          borderRadius: '8px',
          padding: '24px',
          marginBottom: '32px',
          textAlign: 'left'
        }}>
          <h3 style={{ fontWeight: 'bold', color: '#333', marginBottom: '16px' }}>Instructions:</h3>
          <ul style={{ color: '#666', lineHeight: '1.8' }}>
            <li>✓ {state.questions.length} questions total</li>
            <li>✓ {state.timePerQuestion} seconds per question</li>
            <li>✓ Select your answer and move forward</li>
            <li>✓ You can review and change answers</li>
            <li>✓ Your score updates in real-time</li>
          </ul>
        </div>

        <button
          onClick={() => {
            startQuiz();
            setShowInstructions(false);
          }}
          style={{
            backgroundColor: '#4caf50',
            color: 'white',
            fontWeight: 'bold',
            padding: '12px 32px',
            borderRadius: '8px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '16px',
            transition: 'all 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#45a049'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4caf50'}
        >
          Start Quiz
        </button>
      </div>
    );
  }

  if (state.isQuizCompleted) {
    return <Results />;
  }

  return (
    <div style={{
      width: '100%',
      maxWidth: '1000px',
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '24px'
    }}>
      <div style={{ gridColumn: 'span 2' }}>
        <Question />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Timer onTimeUp={nextQuestion} />

        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          padding: '16px'
        }}>
          <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#666', marginBottom: '8px' }}>Progress</div>
          <div style={{
            width: '100%',
            backgroundColor: '#ddd',
            borderRadius: '10px',
            height: '8px',
            marginBottom: '8px',
            overflow: 'hidden'
          }}>
            <div
              style={{
                backgroundColor: '#1976d2',
                height: '100%',
                width: `${((state.currentQuestionIndex + 1) / state.questions.length) * 100}%`,
                transition: 'width 0.3s'
              }}
            />
          </div>
          <div style={{ fontSize: '12px', color: '#666', textAlign: 'center' }}>
            {state.currentQuestionIndex + 1}/{state.questions.length}
          </div>
        </div>
      </div>

      <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button
          onClick={previousQuestion}
          disabled={state.currentQuestionIndex === 0}
          style={{
            backgroundColor: state.currentQuestionIndex === 0 ? '#ccc' : '#999',
            color: 'white',
            fontWeight: 'bold',
            padding: '8px 24px',
            borderRadius: '8px',
            border: 'none',
            cursor: state.currentQuestionIndex === 0 ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s'
          }}
        >
          ← Previous
        </button>

        {state.currentQuestionIndex === state.questions.length - 1 ? (
          <button
            onClick={endQuiz}
            style={{
              backgroundColor: '#d32f2f',
              color: 'white',
              fontWeight: 'bold',
              padding: '8px 24px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#b71c1c'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#d32f2f'}
          >
            End Quiz
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            style={{
              backgroundColor: '#1976d2',
              color: 'white',
              fontWeight: 'bold',
              padding: '8px 24px',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1565c0'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1976d2'}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
};