# python-utils-73

A high-performance TypeScript utility library designed to bridge the gap between Pythonic development patterns and native Node.js environments. This collection streamlines common data manipulation tasks, providing robust type-safe helpers for developers who value concise and readable code.

## Features

*   **Type-Safe Iterables:** Efficient implementations of `range()`, `enumerate()`, and `zip()` with full TypeScript interface support.
*   **Deep Object Utilities:** Powerful functions for deep merging, filtering, and key transformation that mimic standard Python dictionary operations.
*   **Memoization & Throttling:** Performance-focused decorators and wrappers to optimize expensive computational tasks with minimal boilerplate.
*   **Zero-Dependency:** Lightweight footprint designed to integrate seamlessly into any modern TypeScript stack without bloat.

## Installation

Install the package via npm or yarn:

```bash
npm install python-utils-73
# or
yarn add python-utils-73
```

## Basic Usage

```typescript
import { range, zip } from 'python-utils-73';

// Create a list of numbers using range-like syntax
const numbers = range(0, 5); // [0, 1, 2, 3, 4]

// Zip two arrays together into an array of tuples
const names = ['Alice', 'Bob'];
const scores = [95, 88];

const results = zip(names, scores);
// Output: [['Alice', 95], ['Bob', 88]]
```

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Distributed under the MIT License. See `LICENSE` for more information.