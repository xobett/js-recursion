import { mergeSort } from "./mergeSort";

it("returns sorted array with an array of 1 element", () => {
  expect(mergeSort([1])).toEqual([1]);
});
it("returns sorted array with an array of 4 elements", () => {
  expect(mergeSort([2, 4, 3, 1])).toEqual([1, 2, 3, 4]);
});
it("returns sorted array with an array of 8 elements", () => {
  expect(mergeSort([2, 5, 0, 7, 1, 3, 4, 6])).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
});
