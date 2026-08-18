// SOLUTION EXPLAINED

// merge sort works by taking an unsorted array, splitting it in half, sorting each half and then merging those sorted halfs

// for example, if we take as an example mergeSort([2, 1])
// first, we split the array in half
// then we make our recursive call, why?
// because every time we split our array, our function will eventually be called with a single item array, such as [2]
// since we have no more elements to divide with, it is already considered sorted, so we return it, that's our base case
// after getting each half sorted, we have two separate sorted arrays, [2] and [1]
// then we sort them by using a function called sort, which will merge both arrays into one sorted array

// our sort function works by takes in two arrays
// then it goes through each of the array elements
// compares if the element we are currently pointing at from the first array is minor than the currently pointed element of the second array
// if so, it adds the current element from the first array to the sorted array
// if not, it adds the other element it is being compared to, to the sorted array
// then, the array from which we pushed our element to the sorted array, moves its current pointed element to the next position, using index positions
// after iterating through all of the elements from either one of the two given arrays
// we push the remaining values from the arrays to the sorted array, since they are already considered sorted

// calling sort([2], [1]), will then return [1, 2], following the previous defined steps

// the same steps defined above are done regardless of how big is the given unsorted array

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
