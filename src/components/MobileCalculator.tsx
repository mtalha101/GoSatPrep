import { Delete } from 'lucide-react';
import { useState } from 'react';

export default function MobileCalculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const clearEntry = () => {
    setDisplay('0');
  };

  const deleteDigit = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      let newValue = currentValue;

      switch (operation) {
        case '+':
          newValue = currentValue + inputValue;
          break;
        case '-':
          newValue = currentValue - inputValue;
          break;
        case '×':
          newValue = currentValue * inputValue;
          break;
        case '÷':
          newValue = currentValue / inputValue;
          break;
        default:
          break;
      }

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const currentValue = previousValue;
      let newValue = currentValue;

      switch (operation) {
        case '+':
          newValue = currentValue + inputValue;
          break;
        case '-':
          newValue = currentValue - inputValue;
          break;
        case '×':
          newValue = currentValue * inputValue;
          break;
        case '÷':
          newValue = currentValue / inputValue;
          break;
        default:
          break;
      }

      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const CalcButton = ({ children, onClick, className = '', variant = 'default' }: any) => {
    const baseClass = 'h-16 rounded-lg font-medium text-xl transition-colors flex items-center justify-center';
    const variantClasses = {
      default: 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-900 dark:text-white',
      operation: 'bg-primary-100 dark:bg-primary-900 hover:bg-primary-200 dark:hover:bg-primary-800 text-primary-700 dark:text-primary-300',
      equals: 'bg-primary-500 hover:bg-primary-600 text-white',
      clear: 'bg-red-100 dark:bg-red-900 hover:bg-red-200 dark:hover:bg-red-800 text-red-700 dark:text-red-300',
    };

    return (
      <button
        onClick={onClick}
        className={`${baseClass} ${variantClasses[variant as keyof typeof variantClasses]} ${className}`}
      >
        {children}
      </button>
    );
  };

  return (
    <div className="flex flex-col h-full w-full overflow-hidden bg-white dark:bg-gray-950">
      {/* Display */}
      <div className="flex-shrink-0 p-6 bg-gray-900 dark:bg-gray-950 border-b border-gray-700">
        <div className="text-right text-4xl font-mono text-white break-all min-h-[3rem]">
          {display}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-4 gap-3">
          {/* Row 1 */}
          <CalcButton onClick={clear} variant="clear">C</CalcButton>
          <CalcButton onClick={clearEntry} variant="clear">CE</CalcButton>
          <CalcButton onClick={deleteDigit}>
            <Delete size={20} />
          </CalcButton>
          <CalcButton onClick={() => performOperation('÷')} variant="operation">÷</CalcButton>

          {/* Row 2 */}
          <CalcButton onClick={() => inputDigit('7')}>7</CalcButton>
          <CalcButton onClick={() => inputDigit('8')}>8</CalcButton>
          <CalcButton onClick={() => inputDigit('9')}>9</CalcButton>
          <CalcButton onClick={() => performOperation('×')} variant="operation">×</CalcButton>

          {/* Row 3 */}
          <CalcButton onClick={() => inputDigit('4')}>4</CalcButton>
          <CalcButton onClick={() => inputDigit('5')}>5</CalcButton>
          <CalcButton onClick={() => inputDigit('6')}>6</CalcButton>
          <CalcButton onClick={() => performOperation('-')} variant="operation">-</CalcButton>

          {/* Row 4 */}
          <CalcButton onClick={() => inputDigit('1')}>1</CalcButton>
          <CalcButton onClick={() => inputDigit('2')}>2</CalcButton>
          <CalcButton onClick={() => inputDigit('3')}>3</CalcButton>
          <CalcButton onClick={() => performOperation('+')} variant="operation">+</CalcButton>

          {/* Row 5 */}
          <CalcButton onClick={() => inputDigit('0')} className="col-span-2">0</CalcButton>
          <CalcButton onClick={inputDecimal}>.</CalcButton>
          <CalcButton onClick={calculate} variant="equals">=</CalcButton>
        </div>
      </div>
    </div>
  );
}

