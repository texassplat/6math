import React, { useState } from 'react';
import { Problem, UserAnswer } from '../types/Problem';
import { NumberLine } from './NumberLine';

interface ProblemCardProps {
  problem: Problem;
  onAnswer: (answer: UserAnswer) => void;
  userAnswer?: UserAnswer;
}

export const ProblemCard: React.FC<ProblemCardProps> = ({
  problem,
  onAnswer,
  userAnswer
}) => {
  const [inputValue, setInputValue] = useState(userAnswer?.userAnswer || '');
  const [numberSentenceValue, setNumberSentenceValue] = useState(userAnswer?.numberSentence || '');
  const [hasSubmitted, setHasSubmitted] = useState(!!userAnswer);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSubmit = () => {
    if (inputValue.trim() === '' || hasSubmitted) return;
    if (problem.requiresNumberSentence && numberSentenceValue.trim() === '') return;

    const numericAnswer = parseFloat(inputValue);
    const isCorrect = numericAnswer === problem.answer;

    let isNumberSentenceCorrect = true;
    if (problem.requiresNumberSentence && problem.correctNumberSentence) {
      // Normalize the input for comparison (remove spaces, handle different formats)
      const normalizeExpression = (expr: string) => {
        return expr.replace(/\s/g, '').replace(/\*/g, '×').replace(/\//g, '÷');
      };
      isNumberSentenceCorrect = normalizeExpression(numberSentenceValue) === normalizeExpression(problem.correctNumberSentence);
    }

    const answer: UserAnswer = {
      problemId: problem.id,
      userAnswer: inputValue,
      numberSentence: problem.requiresNumberSentence ? numberSentenceValue : undefined,
      isCorrect: isCorrect && isNumberSentenceCorrect,
      isNumberSentenceCorrect,
      timestamp: Date.now()
    };

    setHasSubmitted(true);
    onAnswer(answer);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };


  return (
    <div className="problem-card">
      {/* Problem Type Badge */}
      <div className="problem-header">
        <span className={`problem-badge ${
          problem.type === 'basic' ? 'badge-basic' :
          problem.type === 'word' ? 'badge-word' :
          'badge-numberline'
        }`}>
          {problem.type === 'basic' ? 'Basic Operation' :
           problem.type === 'word' ? 'Word Problem' :
           'Number Line'}
        </span>

        {showFeedback && hasSubmitted && (
          <div className={`feedback-badge ${
            userAnswer?.isCorrect ? 'feedback-correct' : 'feedback-incorrect'
          }`}>
            {userAnswer?.isCorrect ? '✓ Correct' : '✗ Incorrect'}
          </div>
        )}
      </div>

      {/* Problem Context (for word problems) */}
      {problem.context && (
        <div className="problem-context">
          <p>{problem.context}</p>
        </div>
      )}

      {/* Number Line Visualization */}
      {problem.type === 'numberline' && (
        <div className="number-line-container">
          <NumberLine problem={problem} showSolution={showFeedback && hasSubmitted} />
        </div>
      )}

      {/* Expression */}
      {!problem.requiresNumberSentence && (
        <div>
          <h3 className="problem-question">
            {problem.type === 'numberline' && !problem.context ?
              'What expression does this number line represent?' :
              'Solve:'
            }
          </h3>
          <div className="problem-expression">
            {problem.expression}
          </div>
        </div>
      )}

      {/* Number Sentence Input (for word problems) */}
      {problem.requiresNumberSentence && (
        <div className="answer-section" style={{marginBottom: '1rem'}}>
          <label className="answer-label">
            Number Sentence:
          </label>
          <div className="answer-input-group">
            <input
              type="text"
              value={numberSentenceValue}
              onChange={(e) => setNumberSentenceValue(e.target.value)}
              onKeyPress={handleKeyPress}
              className={`answer-input ${showFeedback && hasSubmitted ? (userAnswer?.isNumberSentenceCorrect ? 'correct' : 'incorrect') : ''}`}
              placeholder="e.g., 5 × (-3) or 20 ÷ 4"
              disabled={hasSubmitted}
            />
          </div>
        </div>
      )}

      {/* Final Answer Input */}
      <div className="answer-section">
        <label className="answer-label">
          {problem.requiresNumberSentence ? 'Final Answer:' : 'Answer:'}
        </label>
        <div className="answer-input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            className={`answer-input ${showFeedback && hasSubmitted ? (userAnswer?.isCorrect ? 'correct' : 'incorrect') : ''}`}
            placeholder="Enter answer"
            disabled={hasSubmitted}
          />
          {problem.units && (
            <span className="units-label">{problem.units}</span>
          )}
        </div>

        <div style={{display: 'flex', gap: '0.5rem'}}>
          {!hasSubmitted && (
            <button
              onClick={handleSubmit}
              disabled={inputValue.trim() === '' || (problem.requiresNumberSentence && numberSentenceValue.trim() === '')}
              className="btn btn-primary"
            >
              Submit
            </button>
          )}
          {hasSubmitted && (
            <button
              onClick={() => setShowFeedback(!showFeedback)}
              className={`btn ${showFeedback ? 'btn-secondary' : 'btn-primary'}`}
            >
              {showFeedback ? 'Hide Answer' : 'Show Answer'}
            </button>
          )}
        </div>
      </div>

      {/* Feedback */}
      {showFeedback && hasSubmitted && (
        <div className={`feedback-section ${
          userAnswer?.isCorrect ? 'feedback-correct-section' : 'feedback-incorrect-section'
        }`}>
          <div className={`feedback-text ${
            userAnswer?.isCorrect ? 'feedback-correct-text' : 'feedback-incorrect-text'
          }`}>
            {userAnswer?.isCorrect ? (
              '🎉 Excellent work! Both your number sentence and answer are correct.'
            ) : (
              <>
                {problem.requiresNumberSentence && (
                  <div style={{marginBottom: '0.75rem'}}>
                    {userAnswer?.isNumberSentenceCorrect ? (
                      '✓ Number sentence is correct.'
                    ) : (
                      <>
                        <div style={{marginBottom: '0.5rem'}}>
                          ✗ Correct number sentence: <span style={{fontFamily: 'monospace', fontWeight: 'bold'}}>{problem.correctNumberSentence}</span>
                        </div>
                        {problem.numberSentenceExplanation && (
                          <div style={{
                            backgroundColor: '#fef3c7',
                            padding: '0.75rem',
                            borderRadius: '0.375rem',
                            fontSize: '0.875rem',
                            borderLeft: '4px solid #f59e0b',
                            marginBottom: '0.5rem'
                          }}>
                            <strong>Why this number sentence:</strong><br />
                            {problem.numberSentenceExplanation}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
                <div style={{marginBottom: '0.75rem'}}>
                  {parseFloat(userAnswer?.userAnswer || '0') === problem.answer ? (
                    '✓ Final answer is correct.'
                  ) : (
                    <>
                      <div style={{marginBottom: '0.5rem'}}>
                        ✗ Correct final answer: <span style={{fontFamily: 'monospace', fontWeight: 'bold'}}>{problem.answer}</span>
                        {problem.units && ` ${problem.units}`}
                      </div>
                      {problem.explanation && (
                        <div style={{
                          backgroundColor: '#e0f2fe',
                          padding: '0.75rem',
                          borderRadius: '0.375rem',
                          fontSize: '0.875rem',
                          borderLeft: '4px solid #0ea5e9',
                          marginTop: '0.5rem'
                        }}>
                          <strong>How to solve this:</strong><br />
                          <div style={{whiteSpace: 'pre-line', marginTop: '0.25rem'}}>
                            {problem.explanation}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};