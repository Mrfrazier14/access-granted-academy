# Engineering Lab: server-side quiz grading

This AI-assisted practice exercise uses fictional questions to demonstrate API validation and deterministic unit tests. It is a standalone lab, not a deployed change to the Academy application.

## Run

Use Node 24 (native TypeScript stripping, no dependencies or database).

```sh
node --test labs/quiz-validation/grade.test.mjs
```

## Design

The request supplies only selected choice IDs. The server supplies trusted quiz data, validates the complete submission and calculates the result. It rejects missing/unknown question IDs and choices belonging to another question. A valid incorrect selection is still a valid answer.

The pure function separates domain rules from HTTP, authentication and persistence. In a future integration, the route would map invalid inputs to HTTP 400, malformed JSON to 400, missing quiz to 404, then persist attempts/progress only after valid input. Actual HTTP/database integration and behavior for failed quizzes remain to be designed and tested; this lab does not change how completion or certificates work.

## 20-minute independent exercise

1. Run the tests.
2. Write a test for two incorrect valid choices; expected score is 0, not a rejected submission.
3. Add a test for an object with a missing answer that would otherwise be inherited from its prototype; expected rejection.
4. Explain how you would handle JSON parse errors and keep database writes outside the grading function. Why is a client-supplied score untrusted?

## Interview prompt

How do you separate validation, domain logic and persistence in a REST endpoint? Explain error handling and how you would test the route with a mocked database.

## Access Granted video idea

“Why TypeScript types don't validate JSON at runtime”: show the valid/invalid tests, explain why untrusted input needs explicit validation, and demonstrate one test you wrote yourself.
