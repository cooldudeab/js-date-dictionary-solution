const solution = require('./solution');

describe("solution function tests", () => {
    test("Example 1: normal case", () => {
        let input = {
            "2020-01-01": 4, "2020-01-02": 4, "2020-01-03": 6,
            "2020-01-04": 8, "2020-01-05": 2, "2020-01-06": -6,
            "2020-01-07": 2, "2020-01-08": -2
        };
        let expected = { Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2 };
        expect(solution(input)).toEqual(expected);
    });

    test("Example 2: missing Thu & Fri", () => {
        let input = {
            "2020-01-01": 6, "2020-01-04": 12, "2020-01-05": 14,
            "2020-01-06": 2, "2020-01-07": 4
        };
        let expected = { Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14 };
        expect(solution(input)).toEqual(expected);
    });

    test("Case with multiple entries for same day", () => {
        let input = {
            "2020-01-01": 5, // Wed
            "2020-01-08": 10 // Wed again
        };
        let result = solution(input);
        expect(result["Wed"]).toBe(15);
    });

    test("Case with negative values", () => {
        let input = {
            "2020-01-01": -10, // Wed
            "2020-01-02": 20  // Thu
        };
        let result = solution(input);
        expect(result["Wed"]).toBe(-10);
        expect(result["Thu"]).toBe(20);
    });
});
