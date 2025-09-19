import { Problem } from '../types/Problem';

const generateId = (): string => Math.random().toString(36).substr(2, 9);

const getRandomInt = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const getRandomNonZero = (min: number, max: number): number => {
  let num = getRandomInt(min, max);
  return num === 0 ? (Math.random() > 0.5 ? 1 : -1) : num;
};

const generateBasicExplanation = (operation: string, a: number, b: number, answer: number): string => {
  switch (operation) {
    case 'addition':
      if (a >= 0 && b >= 0) {
        return `When adding two positive numbers, simply add them together: ${a} + ${b} = ${answer}`;
      } else if (a < 0 && b < 0) {
        return `When adding two negative numbers, add their absolute values and keep the negative sign: ${a} + ${b} = -(${Math.abs(a)} + ${Math.abs(b)}) = ${answer}`;
      } else {
        return `When adding numbers with different signs, subtract the smaller absolute value from the larger, and use the sign of the number with the larger absolute value: ${a} + ${b} = ${answer}`;
      }

    case 'subtraction':
      return `To subtract integers, change subtraction to addition of the opposite: ${a} - ${b} = ${a} + (${-b}) = ${answer}`;

    case 'multiplication':
      if ((a >= 0 && b >= 0) || (a < 0 && b < 0)) {
        return `When multiplying numbers with the same sign, the result is positive: ${a} × ${b} = ${answer}`;
      } else {
        return `When multiplying numbers with different signs, the result is negative: ${a} × ${b} = ${answer}`;
      }

    case 'division':
      if ((a >= 0 && b >= 0) || (a < 0 && b < 0)) {
        return `When dividing numbers with the same sign, the result is positive: ${a} ÷ ${b} = ${answer}`;
      } else {
        return `When dividing numbers with different signs, the result is negative: ${a} ÷ ${b} = ${answer}`;
      }

    default:
      return 'Check the integer operation rules and try again.';
  }
};

export const generateBasicProblems = (count: number = 8): Problem[] => {
  const problems: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const operations = ['addition', 'subtraction', 'multiplication', 'division'] as const;
    const operation = operations[Math.floor(Math.random() * operations.length)];

    let expression: string;
    let answer: number;
    let a: number, b: number;

    switch (operation) {
      case 'addition':
        a = getRandomInt(-20, 20);
        b = getRandomInt(-20, 20);
        expression = `${a} + ${b < 0 ? `(${b})` : b}`;
        answer = a + b;
        break;

      case 'subtraction':
        a = getRandomInt(-20, 20);
        b = getRandomInt(-20, 20);
        expression = `${a} - ${b < 0 ? `(${b})` : b}`;
        answer = a - b;
        break;

      case 'multiplication':
        a = getRandomInt(-10, 10);
        b = getRandomNonZero(-10, 10);
        expression = `${a} × ${b < 0 ? `(${b})` : b}`;
        answer = a * b;
        break;

      case 'division':
        const divisor = getRandomNonZero(-12, 12);
        const quotient = getRandomInt(-8, 8);
        const dividend = divisor * quotient;
        a = dividend;
        b = divisor;
        expression = `${dividend} ÷ ${divisor < 0 ? `(${divisor})` : divisor}`;
        answer = quotient;
        break;

      default:
        a = 0;
        b = 0;
        expression = '0 + 0';
        answer = 0;
    }

    problems.push({
      id: generateId(),
      type: 'basic',
      operation,
      expression,
      answer,
      explanation: generateBasicExplanation(operation, a, b, answer)
    });
  }

  return problems;
};

export const generateWordProblems = (count: number = 4): Problem[] => {
  const multiplicationProblems = [
    {
      setup: () => {
        const rate = getRandomInt(3, 8);
        const hours = getRandomInt(4, 10);
        return {
          correctNumberSentence: `${hours} × (-${rate})`,
          answer: -hours * rate,
          context: `The temperature dropped at a rate of ${rate} degrees per hour for ${hours} hours. What was the total change in temperature?`,
          units: "degrees",
          numberSentenceExplanation: `Since the temperature is DROPPING (going down), we use negative ${rate}. We multiply the number of hours (${hours}) by the rate of change per hour (-${rate}).`,
          explanation: `Step 1: Identify that "dropping" means negative change, so use -${rate}.\nStep 2: Multiply hours × rate per hour: ${hours} × (-${rate})\nStep 3: When multiplying positive × negative, the result is negative: ${-hours * rate}`
        };
      }
    },
    {
      setup: () => {
        const withdrawals = getRandomInt(3, 6);
        const amount = getRandomInt(25, 100);
        return {
          correctNumberSentence: `${withdrawals} × (-${amount})`,
          answer: -withdrawals * amount,
          context: `Flora made ${withdrawals} withdrawals of $${amount} each from her bank account. What was the overall change in her account?`,
          units: "dollars",
          numberSentenceExplanation: `Withdrawals REMOVE money from the account, so each withdrawal is -$${amount}. We multiply the number of withdrawals (${withdrawals}) by the amount per withdrawal (-${amount}).`,
          explanation: `Step 1: Withdrawals decrease the account balance, so use -${amount}.\nStep 2: Multiply number of withdrawals × amount per withdrawal: ${withdrawals} × (-${amount})\nStep 3: Positive × negative = negative: ${-withdrawals * amount}`
        };
      }
    },
    {
      setup: () => {
        const weeks = getRandomInt(4, 8);
        const inches = getRandomInt(2, 5);
        return {
          correctNumberSentence: `${weeks} × (-${inches})`,
          answer: -weeks * inches,
          context: `A drought causes the water level to drop ${inches} inches each week for ${weeks} weeks. What was the total change in water level?`,
          units: "inches",
          numberSentenceExplanation: `The water level DROPS (goes down), so we use negative ${inches}. We multiply the number of weeks (${weeks}) by the change per week (-${inches}).`,
          explanation: `Step 1: "Drop" means negative change, so use -${inches}.\nStep 2: Multiply weeks × change per week: ${weeks} × (-${inches})\nStep 3: Positive × negative = negative: ${-weeks * inches}`
        };
      }
    },
    {
      setup: () => {
        const months = getRandomInt(4, 8);
        const cost = getRandomInt(8, 20);
        return {
          correctNumberSentence: `${months} × (-${cost})`,
          answer: -months * cost,
          context: `Jake's monthly subscription costs $${cost}. If he charges it to his credit card for ${months} months without making payments, what will his debt be?`,
          units: "dollars",
          numberSentenceExplanation: `Charging to credit card without payment creates DEBT (negative money). Each month adds -$${cost} to his debt. Multiply months (${months}) by debt per month (-${cost}).`,
          explanation: `Step 1: Debt is negative money, so use -${cost}.\nStep 2: Multiply months × debt per month: ${months} × (-${cost})\nStep 3: Positive × negative = negative: ${-months * cost}`
        };
      }
    }
  ];

  const temperatureProblems = [
    {
      setup: () => {
        const startTemp = getRandomInt(30, 70);
        const hours = getRandomInt(3, 6);
        const ratePerHour = getRandomInt(3, 8);
        const totalChange = hours * ratePerHour;
        const endTime = 7 + hours; // Starting at 7:00 pm
        const endTimeDisplay = endTime > 12 ? `${endTime - 12}:00 am` : `${endTime}:00 pm`;

        return {
          correctNumberSentence: `${hours} × (-${ratePerHour})`,
          answer: -totalChange,
          context: `At 7:00 pm the temperature was ${startTemp}°F. If the temperature dropped steadily at a rate of ${ratePerHour} degrees per hour, what was the total change in temperature at ${endTimeDisplay}?`,
          units: "degrees",
          numberSentenceExplanation: `The temperature DROPS (goes down), so each hour the change is -${ratePerHour}°F. We multiply the number of hours (${hours}) by the rate of change per hour (-${ratePerHour}).`,
          explanation: `Step 1: "Dropped" means negative change, so use -${ratePerHour}°F per hour.\\nStep 2: Calculate total time: ${endTimeDisplay} - 7:00 pm = ${hours} hours\\nStep 3: Multiply hours × change per hour: ${hours} × (-${ratePerHour})\\nStep 4: ${hours} × (-${ratePerHour}) = ${-totalChange}°F`
        };
      }
    },
    {
      setup: () => {
        const startTemp = getRandomInt(-10, 20);
        const hours = getRandomInt(4, 8);
        const ratePerHour = getRandomInt(2, 5);
        const totalChange = hours * ratePerHour;

        return {
          correctNumberSentence: `${hours} × ${ratePerHour}`,
          answer: totalChange,
          context: `The temperature was ${startTemp}°F at midnight. If the temperature rose steadily at a rate of ${ratePerHour} degrees per hour for ${hours} hours, what was the total change in temperature?`,
          units: "degrees",
          numberSentenceExplanation: `The temperature RISES (goes up), so each hour the change is +${ratePerHour}°F. We multiply the number of hours (${hours}) by the rate of change per hour (+${ratePerHour}).`,
          explanation: `Step 1: "Rose" means positive change, so use +${ratePerHour}°F per hour.\\nStep 2: Multiply hours × change per hour: ${hours} × ${ratePerHour}\\nStep 3: ${hours} × ${ratePerHour} = ${totalChange}°F`
        };
      }
    },
    {
      setup: () => {
        const hours = getRandomInt(4, 8);
        const totalDrop = getRandomInt(16, 40);
        const ratePerHour = Math.floor(totalDrop / hours); // Ensure it divides evenly
        const actualTotal = ratePerHour * hours;

        return {
          correctNumberSentence: `(-${actualTotal}) ÷ ${hours}`,
          answer: -ratePerHour,
          context: `Over ${hours} hours, the temperature dropped a total of ${actualTotal} degrees. What was the average change in temperature per hour?`,
          units: "degrees per hour",
          numberSentenceExplanation: `The temperature DROPPED ${actualTotal} degrees total, so we use -${actualTotal}. To find average change per hour, divide total change by number of hours.`,
          explanation: `Step 1: "Dropped" means negative change, so total change is -${actualTotal}°F.\\nStep 2: Divide total change by hours: (-${actualTotal}) ÷ ${hours}\\nStep 3: (-${actualTotal}) ÷ ${hours} = ${-ratePerHour}°F per hour`
        };
      }
    },
    {
      setup: () => {
        const startTemp = getRandomInt(35, 65);
        const hours = getRandomInt(3, 6);
        const ratePerHour = getRandomInt(4, 7);
        const totalChange = hours * ratePerHour;
        const finalTemp = startTemp - totalChange;
        const endTime = 6 + hours; // Starting at 6:00 pm
        const endTimeDisplay = endTime > 12 ? `${endTime - 12}:00 am` : `${endTime}:00 pm`;

        return {
          correctNumberSentence: `${startTemp} + (${hours} × (-${ratePerHour}))`,
          answer: finalTemp,
          context: `At 6:00 pm the temperature was ${startTemp}°F. If the temperature dropped steadily at a rate of ${ratePerHour} degrees per hour, what was the temperature at ${endTimeDisplay}?`,
          units: "degrees F",
          numberSentenceExplanation: `Start with the initial temperature (${startTemp}°F), then add the total change. Since it drops ${ratePerHour}°F per hour for ${hours} hours, the change is ${hours} × (-${ratePerHour}).`,
          explanation: `Step 1: Calculate the time elapsed: ${endTimeDisplay} - 6:00 pm = ${hours} hours\\nStep 2: Calculate total temperature change: ${hours} × (-${ratePerHour}) = ${-totalChange}°F\\nStep 3: Add change to starting temperature: ${startTemp} + (${-totalChange}) = ${finalTemp}°F`
        };
      }
    },
    {
      setup: () => {
        const startTemp = getRandomInt(-5, 15);
        const hours = getRandomInt(4, 7);
        const ratePerHour = getRandomInt(3, 6);
        const totalChange = hours * ratePerHour;
        const finalTemp = startTemp + totalChange;

        return {
          correctNumberSentence: `${startTemp} + (${hours} × ${ratePerHour})`,
          answer: finalTemp,
          context: `At 2:00 am the temperature was ${startTemp}°F. If the temperature rose steadily at a rate of ${ratePerHour} degrees per hour for ${hours} hours, what was the temperature at ${2 + hours}:00 am?`,
          units: "degrees F",
          numberSentenceExplanation: `Start with the initial temperature (${startTemp}°F), then add the total change. Since it rises ${ratePerHour}°F per hour for ${hours} hours, the change is ${hours} × ${ratePerHour}.`,
          explanation: `Step 1: Calculate total temperature change: ${hours} hours × ${ratePerHour}°F per hour = ${totalChange}°F\\nStep 2: Add change to starting temperature: ${startTemp} + ${totalChange} = ${finalTemp}°F\\nStep 3: The temperature at ${2 + hours}:00 am is ${finalTemp}°F`
        };
      }
    }
  ];

  const divisionProblems = [
    {
      setup: () => {
        const friends = getRandomInt(3, 6);
        const total = getRandomInt(15, 50) * friends; // Ensure it divides evenly
        return {
          correctNumberSentence: `${total} ÷ ${friends}`,
          answer: total / friends,
          context: `${friends} friends went to dinner and spent $${total}. They want to split the bill evenly. How much will each friend pay?`,
          units: "dollars",
          numberSentenceExplanation: `We have a total amount ($${total}) that needs to be split equally among ${friends} friends. Division splits a total into equal parts.`,
          explanation: `Step 1: Total bill is $${total} (positive because it's money spent).\nStep 2: Divide total by number of friends: ${total} ÷ ${friends}\nStep 3: ${total} ÷ ${friends} = ${total / friends}`
        };
      }
    },
    {
      setup: () => {
        const hours = getRandomInt(4, 12);
        const totalChange = getRandomInt(6, 20) * hours; // Ensure it divides evenly
        return {
          correctNumberSentence: `(-${totalChange}) ÷ ${hours}`,
          answer: -totalChange / hours,
          context: `Over ${hours} hours, the temperature dropped a total of ${totalChange} degrees. What was the average change per hour?`,
          units: "degrees per hour",
          numberSentenceExplanation: `The temperature DROPPED ${totalChange} degrees total, so we use -${totalChange}. To find average change per hour, divide total change by number of hours.`,
          explanation: `Step 1: "Dropped" means negative change, so use -${totalChange}.\nStep 2: Divide total change by hours: (-${totalChange}) ÷ ${hours}\nStep 3: Negative ÷ positive = negative: ${-totalChange / hours}`
        };
      }
    },
    {
      setup: () => {
        const years = getRandomInt(4, 8);
        const totalLoss = getRandomInt(8, 20) * years; // Ensure it divides evenly
        return {
          correctNumberSentence: `(-${totalLoss}) ÷ ${years}`,
          answer: -totalLoss / years,
          context: `A car lost $${totalLoss} in value over ${years} years. What was the average change in value per year?`,
          units: "dollars per year",
          numberSentenceExplanation: `The car LOST value, so the total change is negative: -$${totalLoss}. To find average change per year, divide total loss by number of years.`,
          explanation: `Step 1: "Lost" means negative change, so use -${totalLoss}.\nStep 2: Divide total loss by years: (-${totalLoss}) ÷ ${years}\nStep 3: Negative ÷ positive = negative: ${-totalLoss / years}`
        };
      }
    }
  ];

  const problems: Problem[] = [];

  // Ensure at least one multiplication and one division problem
  const multProblem = multiplicationProblems[Math.floor(Math.random() * multiplicationProblems.length)];
  const multSetup = multProblem.setup();
  problems.push({
    id: generateId(),
    type: 'word',
    operation: 'multiplication',
    expression: '',
    answer: multSetup.answer,
    context: multSetup.context,
    units: multSetup.units,
    requiresNumberSentence: true,
    correctNumberSentence: multSetup.correctNumberSentence,
    explanation: multSetup.explanation,
    numberSentenceExplanation: multSetup.numberSentenceExplanation
  });

  const divProblem = divisionProblems[Math.floor(Math.random() * divisionProblems.length)];
  const divSetup = divProblem.setup();
  problems.push({
    id: generateId(),
    type: 'word',
    operation: 'division',
    expression: '',
    answer: divSetup.answer,
    context: divSetup.context,
    units: divSetup.units,
    requiresNumberSentence: true,
    correctNumberSentence: divSetup.correctNumberSentence,
    explanation: divSetup.explanation,
    numberSentenceExplanation: divSetup.numberSentenceExplanation
  });

  // Fill remaining slots with random problems
  for (let i = 2; i < count; i++) {
    const allProblems = [...multiplicationProblems, ...divisionProblems, ...temperatureProblems];
    const problemTemplate = allProblems[Math.floor(Math.random() * allProblems.length)];
    const setup = problemTemplate.setup();

    problems.push({
      id: generateId(),
      type: 'word',
      operation: setup.correctNumberSentence.includes('×') ? 'multiplication' : 'division',
      expression: '',
      answer: setup.answer,
      context: setup.context,
      units: setup.units,
      requiresNumberSentence: true,
      correctNumberSentence: setup.correctNumberSentence,
      explanation: setup.explanation,
      numberSentenceExplanation: setup.numberSentenceExplanation
    });
  }

  return problems;
};

export const generateNumberLineProblems = (count: number = 2): Problem[] => {
  const problems: Problem[] = [];

  for (let i = 0; i < count; i++) {
    const start = getRandomInt(-10, 10);
    const operation = Math.random() > 0.5 ? 'addition' : 'multiplication';

    if (operation === 'addition') {
      const addend = getRandomInt(-15, 15);
      const end = start + addend;

      problems.push({
        id: generateId(),
        type: 'numberline',
        operation: 'addition',
        expression: `${start} + ${addend < 0 ? `(${addend})` : addend}`,
        answer: end,
        numberLineData: {
          start,
          jumps: [addend],
          end
        }
      });
    } else {
      const multiplier = getRandomInt(2, 4);
      const jumpSize = getRandomInt(2, 6);
      const totalJump = multiplier * jumpSize;
      const end = start + totalJump;

      problems.push({
        id: generateId(),
        type: 'numberline',
        operation: 'multiplication',
        expression: `${multiplier} × ${jumpSize}`,
        answer: totalJump,
        context: `Starting at ${start}, make ${multiplier} jumps of ${jumpSize} units each. What is the total distance moved?`,
        numberLineData: {
          start,
          jumps: Array(multiplier).fill(jumpSize),
          end
        }
      });
    }
  }

  return problems;
};

export const generateMixedProblems = (basicCount = 6, wordCount = 3, numberLineCount = 1): Problem[] => {
  const basic = generateBasicProblems(basicCount);
  const word = generateWordProblems(wordCount);
  const numberLine = generateNumberLineProblems(numberLineCount);

  // Shuffle all problems together
  const allProblems = [...basic, ...word, ...numberLine];
  for (let i = allProblems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allProblems[i], allProblems[j]] = [allProblems[j], allProblems[i]];
  }

  return allProblems;
};