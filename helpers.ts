/**
 * Python-like utility functions for common operations
 */

export const range = (start: number, end?: number, step: number = 1): number[] => {
  const [s, e] = end === undefined ? [0, start] : [start, end];
  return Array.from({ length: Math.ceil((e - s) / step) }, (_, i) => s + i * step);
};

export const enumerate = <T>(arr: T[]): [number, T][] => {
  return arr.map((item, index) => [index, item]);
};

export const zip = <T, U>(arrA: T[], arrB: U[]): [T, U][] => {
  const length = Math.min(arrA.length, arrB.length);
  return Array.from({ length }, (_, i) => [arrA[i], arrB[i]]);
};

export const dictFromEntries = <K extends PropertyKey, V>(entries: [K, V][]): Record<K, V> => {
  return entries.reduce((acc, [key, val]) => ({ ...acc, [key]: val }), {} as Record<K, V>);
};

export const capitalize = (str: string): string => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};