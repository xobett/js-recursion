export const fibonacci = function (n) {
  // base cases
  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  // recursive case
  const sequence = [...fibonacci(n - 1)];
  const length = sequence.length;
  sequence.push(sequence[length - 1] + sequence[length - 2]);
  return sequence;
};

console.log(
  "Result of calling fibonacci() with an input of 4\n" + fibonacci(4),
);
console.log(
  "\nResult of calling fibonacci() with an input of 8\n" + fibonacci(8),
);
