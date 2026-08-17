export const mergeSort = function (arr) {
  // base case
  if (arr.length === 1) return arr; // considered sorted

  // recursive case
  const half = Math.ceil(arr.length / 2);
  // sort left half
  const leftSorted = mergeSort(arr.slice(0, half));
  // sort right half
  const rightSorted = mergeSort(arr.slice(half, arr.length));

  const sortedArr = sort(leftSorted, rightSorted);
  return sortedArr;
};

function sort(arr1, arr2) {
  let i = 0,
    j = 0;
  const sortedArr = [];

  while (i < arr1.length && j < arr2.length) {
    // iterate ONLY if BOTH are under the length of their arrays
    // if not for the previous conditional, we could get into a scenario where either i or j increased, and the value it will compare to is undefined
    if (arr1[i] < arr2[j]) {
      sortedArr.push(arr1[i]);
      i++; // move current value of array 1 to the next position
    } else {
      sortedArr.push(arr2[j]);
      j++; // move current value of array 2 to the next position
    }
  }

  // after iterating, copy remaining values
  // for example, all elements of one array were already sorted and either i or j never got added
  for (; i < arr1.length; i++) {
    sortedArr.push(arr1[i]);
  }

  for (; j < arr2.length; j++) {
    sortedArr.push(arr2[j]);
  }

  return sortedArr;
}

console.log(
  "Result of calling mergeSort() with an input of [2, 4, 3, 1]\n" +
    mergeSort([2, 4, 3, 1]),
);

console.log(
  "\nResult of calling mergeSort() with an input of [2, 5, 0, 7, 1, 3, 4, 6]\n" +
    mergeSort([2, 5, 0, 7, 1, 3, 4, 6]),
);
