import { Calculator as CalculatorIcon, Delete } from 'lucide-react';
import { useState } from 'react';

export default function Calculator() {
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

  const Button2 = ({ children, onClick, className = '', variant = 'default' }: any) => {
    const baseClass = 'h-12 rounded-lg font-medium text-lg transition-colors flex items-center justify-center';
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
    <div className="flex flex-col h-full w-full overflow-hidden bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <CalculatorIcon className="text-primary-600 dark:text-primary-400" size={20} />
          <h3 className="font-semibold text-gray-900 dark:text-white">Calculator</h3>
        </div>
        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
          Use for calculations during the test
        </p>
      </div>

      {/* Calculator Body */}
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Display */}
        <div className="mb-4 p-4 bg-gray-900 dark:bg-gray-950 rounded-lg border border-gray-700">
          <div className="text-right text-3xl font-mono text-white break-all">
            {display}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {/* Row 1 */}
          <Button2 onClick={clear} variant="clear">C</Button2>
          <Button2 onClick={clearEntry} variant="clear">CE</Button2>
          <Button2 onClick={deleteDigit}>
            <Delete size={18} />
          </Button2>
          <Button2 onClick={() => performOperation('÷')} variant="operation">÷</Button2>

          {/* Row 2 */}
          <Button2 onClick={() => inputDigit('7')}>7</Button2>
          <Button2 onClick={() => inputDigit('8')}>8</Button2>
          <Button2 onClick={() => inputDigit('9')}>9</Button2>
          <Button2 onClick={() => performOperation('×')} variant="operation">×</Button2>

          {/* Row 3 */}
          <Button2 onClick={() => inputDigit('4')}>4</Button2>
          <Button2 onClick={() => inputDigit('5')}>5</Button2>
          <Button2 onClick={() => inputDigit('6')}>6</Button2>
          <Button2 onClick={() => performOperation('-')} variant="operation">-</Button2>

          {/* Row 4 */}
          <Button2 onClick={() => inputDigit('1')}>1</Button2>
          <Button2 onClick={() => inputDigit('2')}>2</Button2>
          <Button2 onClick={() => inputDigit('3')}>3</Button2>
          <Button2 onClick={() => performOperation('+')} variant="operation">+</Button2>

          {/* Row 5 */}
          <Button2 onClick={() => inputDigit('0')} className="col-span-2">0</Button2>
          <Button2 onClick={inputDecimal}>.</Button2>
          <Button2 onClick={calculate} variant="equals">=</Button2>
        </div>
      </div>
    </div>
  );
}

