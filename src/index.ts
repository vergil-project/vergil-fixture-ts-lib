// The library's public API: everything public is exported from here.

export { GreetingError } from "./errors.js";
export type { GreetingErrorKind } from "./errors.js";
export { greet, parseGreeting, renderGreeting } from "./greeting.js";
export type { Greeting } from "./greeting.js";
export {
  averageWordLength,
  capitalizeWords,
  containsWord,
  countWord,
  firstWord,
  initials,
  isBlank,
  isPalindrome,
  lastWord,
  longestWord,
  repeatedWords,
  reverseWords,
  shortestWord,
  toIdentifier,
  toSlug,
  truncateWords,
  uniqueWords,
  wordCount,
  wordLengths,
} from "./text.js";
