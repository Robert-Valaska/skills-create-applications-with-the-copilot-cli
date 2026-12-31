const { spawnSync } = require('node:child_process');
const path = require('node:path');
const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  calculate,
} = require('../calculator');

const calculatorPath = path.join(__dirname, '..', 'calculator.js');

describe('addition', () => {
  test('adds the example values from the image', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds negative and decimal numbers', () => {
    expect(add(-2, 5)).toBe(3);
    expect(add(1.25, 2.5)).toBe(3.75);
  });
});

describe('subtraction', () => {
  test('subtracts the example values from the image', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  test('supports negative results and negative operands', () => {
    expect(subtract(3, 8)).toBe(-5);
    expect(subtract(-3, -8)).toBe(5);
  });
});

describe('multiplication', () => {
  test('multiplies the example values from the image', () => {
    expect(multiply(45, 2)).toBe(90);
  });

  test('handles zero and negative operands', () => {
    expect(multiply(0, 9)).toBe(0);
    expect(multiply(-4, 3)).toBe(-12);
  });
});

describe('division', () => {
  test('divides the example values from the image', () => {
    expect(divide(20, 5)).toBe(4);
  });

  test('supports fractional results and negative operands', () => {
    expect(divide(7, 2)).toBe(3.5);
    expect(divide(-12, 3)).toBe(-4);
  });

  test('rejects a zero divisor', () => {
    expect(() => divide(1, 0)).toThrow('Division by zero is not allowed.');
  });
});

describe('modulo', () => {
  test('returns the remainder', () => {
    expect(modulo(5, 2)).toBe(1);
    expect(modulo(10, 3)).toBe(1);
    expect(modulo(-10, 3)).toBe(-1);
  });

  test('rejects a zero divisor', () => {
    expect(() => modulo(10, 0)).toThrow('Modulo by zero is not allowed.');
  });
});

describe('power', () => {
  test('raises the base to the exponent', () => {
    expect(power(2, 3)).toBe(8);
    expect(power(2, -2)).toBe(0.25);
  });
});

describe('square root', () => {
  test('returns the square root', () => {
    expect(squareRoot(9)).toBe(3);
    expect(squareRoot(16)).toBe(4);
    expect(squareRoot(0)).toBe(0);
  });

  test('rejects negative and non-finite inputs', () => {
    expect(() => squareRoot(-1)).toThrow(
      'Square root of a negative number is not allowed.',
    );
    expect(() => squareRoot(Number.NaN)).toThrow(
      'The input must be a finite number.',
    );
  });
});

describe('calculate', () => {
  test.each([
    [2, '+', 3, 5],
    [10, '-', 4, 6],
    [45, '*', 2, 90],
    [20, '/', 5, 4],
    [5, '%', 2, 1],
    [10, '%', 3, 1],
    [2, '^', 3, 8],
  ])('calculates %s %s %s', (left, operator, right, expected) => {
    expect(calculate(left, operator, right)).toBe(expected);
  });

  test('rejects unsupported operators', () => {
    expect(() => calculate(2, '?', 3)).toThrow('Unsupported operator');
  });

  test('rejects non-finite operands', () => {
    expect(() => calculate(Number.NaN, '+', 1)).toThrow(
      'Both operands must be finite numbers.',
    );
    expect(() => calculate(1, '+', Number.POSITIVE_INFINITY)).toThrow(
      'Both operands must be finite numbers.',
    );
  });
});

describe('CLI', () => {
  test('prints a readable calculation result', () => {
    const result = spawnSync(
      process.execPath,
      [calculatorPath, '8', '*', '2'],
      { encoding: 'utf8' },
    );

    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe('8 * 2 = 16');
  });

  test.each([
    ['5', '%', '2', '5 % 2 = 1'],
    ['2', '^', '3', '2 ^ 3 = 8'],
  ])('prints the result for %s %s %s', (left, operator, right, expected) => {
    const result = spawnSync(
      process.execPath,
      [calculatorPath, left, operator, right],
      { encoding: 'utf8' },
    );

    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe(expected);
  });

  test('prints a square root result', () => {
    const result = spawnSync(
      process.execPath,
      [calculatorPath, 'sqrt', '16'],
      { encoding: 'utf8' },
    );

    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toBe('sqrt(16) = 4');
  });

  test('reports division by zero and exits unsuccessfully', () => {
    const result = spawnSync(
      process.execPath,
      [calculatorPath, '1', '/', '0'],
      { encoding: 'utf8' },
    );

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Division by zero is not allowed.');
  });

  test('prints usage when arguments are missing', () => {
    const result = spawnSync(process.execPath, [calculatorPath, '1', '+'], {
      encoding: 'utf8',
    });

    expect(result.status).toBe(1);
    expect(result.stderr).toContain('Usage:');
  });
});
