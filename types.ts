/**
 * Core interface definitions for data handling
 */

export interface DataPacket<T = unknown> {
  id: string;
  payload: T;
  timestamp: number;
  metadata?: Record<string, string | number>;
}

export type DataTransformer<T, R> = (input: T) => R;

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Generic collection wrapper for API responses
 */
export interface DataCollection<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export type Nullable<T> = T | null | undefined;

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/**
 * Utility for asserting non-nullable types
 */
export function isDefined<T>(val: Nullable<T>): val is T {
  return val !== null && val !== undefined;
}

/**
 * Configuration for data processing streams
 */
export interface StreamOptions {
  batchSize: number;
  parallel: boolean;
  retryCount: number;
}