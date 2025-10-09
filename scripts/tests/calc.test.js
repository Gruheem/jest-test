/**
 * @jest-environment jsdom
 */

const addition = require("../calc");

describe("Calculator", () => {
  describe("Addition function", () => {
    test("Should return 42 for 20 + 22", () => {
      expect(addition(20, 22)).toBe(42);
    });
    test("Should return 73 for 42 + 31", () => {
      expect(addition(42, 31)).toBe(73);
    });
    test("Should return NaN if no parameters are provided", () => {
      expect(addition()).toBeNaN();
    });
    test("Should return NaN if one parameter is missing", () => {
      expect(addition(5)).toBeNaN();
    });
    test("Should return NaN if a string is passed as one parameter", () => {
      expect(addition("5", 3)).toBeNaN();
    });
    test("Should return NaN if strings are passed as both parameters", () => {
      expect(addition("5", "3")).toBeNaN();
    });
    test("Should handle null as a parameter", () => {
      expect(addition(null, 5)).toBe(5);
    });
    test("Should handle null for both parameters", () => {
      expect(addition(null, null)).toBe(0);
    });
    test("Should return NaN if undefined is passed as a parameter", () => {
      expect(addition(undefined, 5)).toBeNaN();
    });
    test("Should return NaN if both parameters are undefined", () => {
      expect(addition(undefined, undefined)).toBeNaN();
    });
    test("Should correctly add floating point numbers", () => {
      expect(addition(2.5, 3.5)).toBeCloseTo(6);
    });
    test("Should correctly add negative numbers", () => {
      expect(addition(-2, -3)).toBe(-5);
    });
    test("Should correctly add positive and negative numbers", () => {
      expect(addition(5, -3)).toBe(2);
    });
  });

  describe("Subtraction function", () => {});
  describe("Multiplication function", () => {});
  describe("Division function", () => {});
});
