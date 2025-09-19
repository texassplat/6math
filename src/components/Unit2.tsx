import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Problem, UserAnswer } from '../types/Problem';
import { generateMixedProblems } from '../utils/problemGenerator';
import { ProblemCard } from './ProblemCard';

const Unit2: React.FC = () => {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [currentSet, setCurrentSet] = useState<number>(1);

  // Generate initial problems
  useEffect(() => {
    setProblems(generateMixedProblems(6, 3, 1));
  }, [currentSet]);

  const handleAnswer = (answer: UserAnswer) => {
    setUserAnswers(prev => {
      const filtered = prev.filter(a => a.problemId !== answer.problemId);
      return [...filtered, answer];
    });
  };

  const generateNewSet = () => {
    setCurrentSet(prev => prev + 1);
    setUserAnswers([]);
  };

  const getScore = () => {
    const correctAnswers = userAnswers.filter(a => a.isCorrect).length;
    return { correct: correctAnswers, total: userAnswers.length };
  };

  const score = getScore();

  return (
    <div className="app-container">
      <Link to="/" className="back-link">← Back to Menu</Link>

      {/* Animated Background Orbs */}
      <div className="floating-orbs">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div>
            <h1 className="header-title">
              Unit 2: Integer Operations Practice
            </h1>
            <p className="header-subtitle">
              Practice adding, subtracting, multiplying, and dividing integers
            </p>
          </div>
          <div className="header-controls">
            {userAnswers.length > 0 && (
              <div className="score-display">
                Score: {score.correct}/{score.total} ({Math.round((score.correct / score.total) * 100)}%)
              </div>
            )}
            <div className="button-group">
              <button
                onClick={generateNewSet}
                className="btn btn-success"
              >
                New Problems
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {problems.length === 0 ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Generating problems...</p>
          </div>
        ) : (
          <div className="problems-grid">
            {problems.map((problem) => {
              const userAnswer = userAnswers.find(a => a.problemId === problem.id);
              return (
                <ProblemCard
                  key={problem.id}
                  problem={problem}
                  onAnswer={handleAnswer}
                  userAnswer={userAnswer}
                />
              );
            })}
          </div>
        )}

        {/* Instructions */}
        <div className="instructions">
          <h2 className="instructions-title">Instructions</h2>
          <div className="instructions-list">
            <p>• <strong>Basic Operations:</strong> Solve addition, subtraction, multiplication, and division problems with integers</p>
            <p>• <strong>Word Problems:</strong> Read carefully, write the number sentence, then solve for the final answer</p>
            <p>• <strong>Number Sentence:</strong> Use × for multiplication and ÷ for division (e.g., 5 × (-3) or (-20) ÷ 4)</p>
            <p>• <strong>Number Line:</strong> Use the visual representation to understand the problem</p>
            <p>• <strong>Remember:</strong> Negative × Negative = Positive, Negative × Positive = Negative</p>
            <p>• <strong>When you get stuck:</strong> Click "Show Answer" on each problem to see detailed explanations</p>
            <p>• <strong>Learn from mistakes:</strong> Wrong answers include step-by-step explanations to help you understand</p>
            <p>• Click "New Problems" to generate a fresh set of practice problems</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Unit2;