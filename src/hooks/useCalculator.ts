import { useCallback, useState } from 'react';

interface CalculatorState {
  display: string;
  expression: string;
  operator: string | null;
  prevValue: string | null;
  waitingForOperand: boolean;
  hasResult: boolean;
}

const initialState: CalculatorState = {
  display: '0',
  expression: '',
  operator: null,
  prevValue: null,
  waitingForOperand: false,
  hasResult: false,
};

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>(initialState);

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const formatNumber = (num: number): string => {
    const str = num.toString();
    if (str.includes('e')) return str; // scientific notation fallback
    const [int, dec] = str.split('.');
    if (dec && dec.length > 8) return parseFloat(num.toFixed(8)).toString();
    return str;
  };

  const handleInput = useCallback((value: string) => {
    setState((prev) => {
      // AC - reset
      if (value === 'AC') return initialState;

      // Toggle sign
      if (value === 'TOGGLE') {
        const toggled = parseFloat(prev.display) * -1;
        return { ...prev, display: formatNumber(toggled) };
      }

      // Percentage
      if (value === '%') {
        const pct = parseFloat(prev.display) / 100;
        return { ...prev, display: formatNumber(pct) };
      }

      // Equals
      if (value === '=') {
        if (!prev.operator || prev.prevValue === null) return prev;
        const result = calculate(
          parseFloat(prev.prevValue),
          parseFloat(prev.display),
          prev.operator
        );
        const formatted = formatNumber(result);
        return {
          display: formatted,
          expression: `${prev.prevValue} ${prev.operator} ${prev.display} =`,
          operator: null,
          prevValue: formatted,
          waitingForOperand: true,
          hasResult: true,
        };
      }

      // Operator
      if (['+', '-', '*', '/'].includes(value)) {
        const current = parseFloat(prev.display);
        if (prev.operator && !prev.waitingForOperand) {
          const result = calculate(
            parseFloat(prev.prevValue!),
            current,
            prev.operator
          );
          const formatted = formatNumber(result);
          return {
            display: formatted,
            expression: `${formatted} ${value}`,
            operator: value,
            prevValue: formatted,
            waitingForOperand: true,
            hasResult: false,
          };
        }
        return {
          ...prev,
          expression: `${prev.display} ${value}`,
          operator: value,
          prevValue: prev.display,
          waitingForOperand: true,
          hasResult: false,
        };
      }

      // Decimal point
      if (value === '.') {
        if (prev.waitingForOperand) {
          return { ...prev, display: '0.', waitingForOperand: false };
        }
        if (prev.display.includes('.')) return prev;
        return { ...prev, display: prev.display + '.' };
      }

      // Number input
      if (prev.waitingForOperand || prev.hasResult) {
        return {
          ...prev,
          display: value,
          waitingForOperand: false,
          hasResult: false,
        };
      }

      const newDisplay =
        prev.display === '0' ? value : prev.display + value;

      if (newDisplay.replace('.', '').replace('-', '').length > 9) return prev;

      return { ...prev, display: newDisplay };
    });
  }, []);

  return {
    display: state.display,
    expression: state.expression,
    handleInput,
  };
}