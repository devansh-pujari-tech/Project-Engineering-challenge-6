# Pre-Refactor Audit - Dev Confessions API

This document lists the architectural and code-quality issues found in the initial version of the Dev Confessions API.

## 1. Meaningless Variable Names
The codebase uses many single-letter or vague variable names that make it difficult to understand the data flow:
- `x` (global): Used as an ID counter. Should be `lastConfessionId`.
- `t` (parameter in `handleAll`): Represents the operation type. Should be `operationType`.
- `d`: Holds the request body (`req.body`). Should be `confessionData`.
- `r`: Holds request parameters (`req.params`). Should be `requestParams`.
- `tmp`: Temporary object created for a new confession. Should be `newConfession`.
- `arr`: Array of sorted confessions. Should be `sortedConfessions`.
- `i`: Parsed integer ID. Should be `confessionId`.
- `info`: Found confession object. Should be `foundConfession`.
- `fn`: Predicate variable in `find`. Should be `confession`.
- `cat`: Category from params. Should be `categoryName`.
- `cats`: Array of valid categories. Should be `VALID_CATEGORIES`.
- `stuff`: Filtered confessions. Should be `filteredConfessions`.
- `handler`: Index of confession for deletion. Should be `confessionIndex`.
- `res2`: Result of the `splice` operation. Should be `deletedItems`.

## 2. Monolithic Function (`handleAll`)
The `handleAll` function (lines 6-96) is a classic "God function" that violates the Single Responsibility Principle:
- **Input Validation**: Checks if text exists, its length, and valid categories.
- **Business Logic**: Determines how to shape the responses and handle operations.
- **Database Operations**: Manipulates the `confessions` array directly (push, find, filter, splice).
- **Authentication**: Checks the `x-delete-token` header.
- **Response Handling**: Sends HTTP responses with various status codes.

## 3. Lack of MVC Structure
The entire application logic is contained within `app.js`. There is no separation between routing, request handling (controllers), and business logic/data access (services).

## 4. Hardcoded Values
Multiple sensitive or configuration values are hardcoded:
- **Port**: `3000` is used in multiple places.
- **Secret Token**: `supersecret123` is hardcoded as an authentication token.
- **API Base Paths**: `/api/v1/confessions` is repeated across all route definitions.
- **Categories**: The list of allowed categories is duplicated in the "create" and "getCat" logic.

## 5. Missing Comments and Documentation
The code lacks any documentation or inline comments explaining the rationale behind logic (e.g., why categories are restricted or why specific status codes are used).

## 6. Global State Management
The `confessions` array and `x` counter are global variables, which makes the code harder to test and scale.

## 7. Error Handling
Error handling is inconsistent, sometimes using `res.send` and other times `res.json` or `res.status(500).send("broken")`.
