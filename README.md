# python-utils-73

A robust collection of TypeScript utility functions designed to streamline common data processing and validation tasks. This library bridges the gap between complex runtime requirements and type-safe development patterns.

## Features

*   **Type-Safe Sanitization**: Advanced string and object sanitization methods to clean input data without losing TypeScript schema integrity.
*   **Performance-First Utilities**: Highly optimized helper functions for deep merging objects and debouncing events in browser-based environments.
*   **Zero-Dependency Core**: Built entirely with native TypeScript, ensuring a lightweight footprint and no hidden vulnerability risks for your projects.
*   **Extended Date/Time Parsers**: Simplified API wrappers for complex ISO-8601 formatting and cross-timezone comparison operations.

## Installation

Install the package via npm:

```bash
npm install python-utils-73
```

Or using yarn:

```bash
yarn add python-utils-73
```

## Usage

Import the utilities directly into your TypeScript files to handle common runtime tasks with full type support:

```typescript
import { sanitizeObject, debounce } from 'python-utils-73';

const rawData = { name: '  John Doe  ', age: 30 };
const cleanData = sanitizeObject(rawData);

console.log(cleanData); // { name: 'John Doe', age: 30 }

const handleResize = debounce(() => {
  console.log('Window resized!');
}, 250);

window.addEventListener('resize', handleResize);
```

## License

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Distributed under the MIT License. See `LICENSE` for more information.