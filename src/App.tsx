import React from 'react';
import { QuizProvider } from './context/QuizContext';
import { QuizContainer } from './components/QuizContainer';
import './App.css';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '32px 16px'
    }}>
      <QuizProvider>
        <QuizContainer />
      </QuizProvider>
    </div>
  );
}

export default App;