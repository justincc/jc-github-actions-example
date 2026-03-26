import { describe, it, expect } from "vitest";
import { add, capitalize, isPalindrome } from "../src/index.js";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("adds negative numbers", () => {
    expect(add(-1, -2)).toBe(-3);
  });

  it("adds zero", () => {
    expect(add(0, 5)).toBe(5);
  });
});

describe("capitalize", () => {
  it("capitalizes the first letter", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  it("handles an already-capitalized string", () => {
    expect(capitalize("Hello")).toBe("Hello");
  });

  it("handles an empty string", () => {
    expect(capitalize("")).toBe("");
  });

  it("handles a single character", () => {
    expect(capitalize("a")).toBe("A");
  });
});

describe("isPalindrome", () => {
  it("detects a simple palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  it("is case-insensitive", () => {
    expect(isPalindrome("Racecar")).toBe(true);
  });

  it("ignores spaces and punctuation", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });

  it("rejects a non-palindrome", () => {
    expect(isPalindrome("hello")).toBe(false);
  });
});
