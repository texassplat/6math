import React from 'react';
import { Problem } from '../types/Problem';

interface NumberLineProps {
  problem: Problem;
  showSolution?: boolean;
}

export const NumberLine: React.FC<NumberLineProps> = ({ problem, showSolution = false }) => {
  if (!problem.numberLineData) return null;

  const { start, jumps, end } = problem.numberLineData;

  // Calculate the range for the number line
  const minValue = Math.min(start, end, ...jumps) - 5;
  const maxValue = Math.max(start, end, ...jumps) + 5;
  const range = maxValue - minValue;

  // SVG dimensions
  const width = 600;
  const height = 120;
  const lineY = height / 2;
  const tickHeight = 20;

  // Helper function to convert value to x position
  const valueToX = (value: number) => {
    return ((value - minValue) / range) * (width - 60) + 30;
  };

  // Generate tick marks
  const ticks = [];
  for (let i = minValue; i <= maxValue; i++) {
    const x = valueToX(i);
    ticks.push(
      <g key={i}>
        <line
          x1={x}
          y1={lineY - tickHeight / 2}
          x2={x}
          y2={lineY + tickHeight / 2}
          stroke="#374151"
          strokeWidth={1}
        />
        <text
          x={x}
          y={lineY + tickHeight + 15}
          textAnchor="middle"
          fontSize="12"
          fill="#374151"
        >
          {i}
        </text>
      </g>
    );
  }

  // Generate jumps
  const jumpArrows: React.JSX.Element[] = [];
  let currentPos = start;

  if (showSolution) {
    jumps.forEach((jump, index) => {
      const startX = valueToX(currentPos);
      const endX = valueToX(currentPos + jump);
      const arrowY = lineY - 35 - (index % 2) * 15; // Alternate heights for multiple jumps

      jumpArrows.push(
        <g key={index}>
          {/* Arrow line */}
          <line
            x1={startX}
            y1={arrowY}
            x2={endX}
            y2={arrowY}
            stroke="#dc2626"
            strokeWidth={2}
            markerEnd="url(#arrowhead)"
          />
          {/* Jump label */}
          <text
            x={(startX + endX) / 2}
            y={arrowY - 5}
            textAnchor="middle"
            fontSize="11"
            fill="#dc2626"
            fontWeight="bold"
          >
            {jump > 0 ? `+${jump}` : `${jump}`}
          </text>
        </g>
      );
      currentPos += jump;
    });
  }

  return (
    <div style={{backgroundColor: 'white', padding: '1rem', borderRadius: '0.5rem', border: '1px solid #e5e7eb'}}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Arrow marker definition */}
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill="#dc2626"
            />
          </marker>
        </defs>

        {/* Main number line */}
        <line
          x1={30}
          y1={lineY}
          x2={width - 30}
          y2={lineY}
          stroke="#374151"
          strokeWidth={2}
        />

        {/* Tick marks and numbers */}
        {ticks}

        {/* Starting point */}
        <circle
          cx={valueToX(start)}
          cy={lineY}
          r="4"
          fill="#059669"
          stroke="#fff"
          strokeWidth="2"
        />
        <text
          x={valueToX(start)}
          y={lineY - 25}
          textAnchor="middle"
          fontSize="12"
          fill="#059669"
          fontWeight="bold"
        >
          Start
        </text>

        {/* Jump arrows (only if showing solution) */}
        {jumpArrows}

        {/* Ending point (only if showing solution) */}
        {showSolution && (
          <>
            <circle
              cx={valueToX(end)}
              cy={lineY}
              r="4"
              fill="#7c3aed"
              stroke="#fff"
              strokeWidth="2"
            />
            <text
              x={valueToX(end)}
              y={lineY - 25}
              textAnchor="middle"
              fontSize="12"
              fill="#7c3aed"
              fontWeight="bold"
            >
              End
            </text>
          </>
        )}
      </svg>
    </div>
  );
};