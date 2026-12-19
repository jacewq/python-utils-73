# python-utils-73

A high-performance utility library designed to bridge the gap between common data manipulation tasks and clean, type-safe TypeScript code. This toolkit provides robust helpers for object transformation, date formatting, and asynchronous flow control in modern web applications.

## Features

*   **Type-Safe Object Deep-Merge:** Effortlessly merge complex, nested configuration objects with full TypeScript support for schema validation.
*   **Async Queue Manager:** Execute promise-based tasks with concurrency limiting to prevent network saturation and API rate-limiting.
*   **Precision Date Utilities:** Simplify timezone conversions and relative time string formatting using a lightweight, dependency-free core.
*   **Deep Value Extraction:** Safely traverse deeply nested data structures using path strings (e.g., `user.profile.settings.theme`) with built-in null-coalescing.

## Installation

Install the package via npm or yarn:

```bash
npm install python-utils-73
# or
yarn add python-utils-73
```

## Basic Usage

```typescript
import { deepMerge, getProperty } from 'python-utils-73';

// 1. Deep merge configuration objects
const baseConfig = { api: { timeout: 5000, retries: 3 } };
const userConfig = { api: { retries: 5 } };
const finalConfig = deepMerge(baseConfig, userConfig);

// 2. Safe property extraction
const data = { user: { profile: { id: 73 } } };
const userId = getProperty(data, 'user.profile.id');

console.log(finalConfig.api.retries); // 5
console.log(userId); // 73
```

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.