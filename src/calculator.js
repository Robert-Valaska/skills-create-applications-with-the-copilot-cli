#!/usr/bin/env node

// Supported operations: addition (+), subtraction (-), multiplication (*), division (/), modulo (%), exponentiation (^), and square root.
function add(left, right) {
  return left + right;
}

function subtract(left, right) {
  return left - right;
}

function multiply(left, right) {
  return left * right;
}

function divide(left, right) {
  if (right === 0) {
    throw new RangeError('Division by zero is not allowed.');
  }

  return left / right;
}

function modulo(left, right) {
  if (right === 0) {
    throw new RangeError('Modulo by zero is not allowed.');
  }

  return left % right;
}

function power(base, exponent) {
  return base ** exponent;
}

function squareRoot(n) {
  if (!Number.isFinite(n)) {
    throw new TypeError('The input must be a finite number.');
  }
  if (n < 0) {
    throw new RangeError('Square root of a negative number is not allowed.');
  }

  return Math.sqrt(n);
}

function calculate(left, operator, right) {
  if (!Number.isFinite(left) || !Number.isFinite(right)) {
    throw new TypeError('Both operands must be finite numbers.');
  }

  switch (operator) {
    case '+':
      return add(left, right);
    case '-':
      return subtract(left, right);
    case '*':
      return multiply(left, right);
    case '/':
      return divide(left, right);
    case '%':
      return modulo(left, right);
    case '^':
      return power(left, right);
    default:
      throw new Error(`Unsupported operator "${operator}". Use +, -, *, /, %, or ^.`);
  }
}

function runCli(args) {
  if (args.length === 2 && args[0] === 'sqrt') {
    const n = Number(args[1]);
    const result = squareRoot(n);
    console.log(`sqrt(${n}) = ${result}`);
    return;
  }

  if (args.length !== 3) {
    throw new Error(
      'Usage: node src/calculator.js <number> <operator> <number> or sqrt <number>\n' +
        'Supported operators: +, -, *, /, %, ^, sqrt',
    );
  }

  const [leftInput, operator, rightInput] = args;
  const left = Number(leftInput);
  const right = Number(rightInput);
  const result = calculate(left, operator, right);

  console.log(`${left} ${operator} ${right} = ${result}`);
}

if (require.main === module) {
  try {
    runCli(process.argv.slice(2));
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  calculate,
};
