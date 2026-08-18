// SOLUTION EXPLAINED

// since fibonacci returns the last number + the previous number before the last number
// our recursive calls start to make sense when we do have those values in our sequence
// to be able to stop an infinite number of recursive calls, and prevent a sequence from not containing the required values
// we take a look at the most simple input our function can be given
// our most base case scenario would be to call the function with an argument of 2
// which will return the first two elements of the list instead of doing a recursive call

// for example, let's take as an example fibonacci(4)
// first it needs the previous sequence, so it makes a recursive call with fibonacci(3)
// fibonacci(3) then needs the previous sequence to it, so it calls fibonacci(2)
// fibonacci(2) returns the first two digits of the sequence instead of making another recursive call
// fibonacci(3) sums those digits and adds the number to the sequence, then it returns the sequence
// fibonacci(4) gets the sequence returned from fibonacci(3), adds the number and finally returns the sequence

export const fibonacci = function (n) {
  // base cases
  if (n <= 0) return []; // handle negative input values
  if (n === 1) return [0]; // return only the first digit of the sequence
  if (n === 2) return [0, 1]; // stops the function from making another recursive call by returning the first two digits

  // recursive case
  const sequence = [...fibonacci(n - 1)]; //in order to get the add next number, get the previous sequence
  const length = sequence.length;
  sequence.push(sequence[length - 1] + sequence[length - 2]); // push the result and return the new sequence
  return sequence;
};

console.log(
  "Result of calling fibonacci() with an input of 4\n" + fibonacci(4),
);
console.log(
  "\nResult of calling fibonacci() with an input of 8\n" + fibonacci(8),
);
