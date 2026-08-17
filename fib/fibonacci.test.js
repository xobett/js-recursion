import { fibonacci } from "./fibonacci";

describe.skip('fibonacci tests', () => {
    it('returns correct sequence given an input of 0', () => {
        expect(fibonacci(0)).toEqual([]);
    })
    it('returns correct sequence given an input of 1', () => {
        expect(fibonacci(1)).toEqual([0]);
    })
    it('returns correct sequence given an input of 2', () => {
        expect(fibonacci(2)).toEqual([0, 1]);
    })
    it('returns correct sequence given an input of 3', () => {
        expect(fibonacci(3)).toEqual([0, 1, 1]);
    })
    it('returns correct sequence given an input of 4', () => {
        expect(fibonacci(4)).toEqual([0, 1, 1, 2]);
    })
    it('returns correct sequence given an input of 5', () => {
        expect(fibonacci(5)).toEqual([0, 1, 1, 2, 3]);
    })
})
