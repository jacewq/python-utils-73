/**
 * common python-like utility operations
 */

export const range = (start: number, end?: number, step = 1): number[] => {
  const [s, e] = end === undefined ? [0, start] : [start, end];
  const length = Math.max(Math.ceil((e - s) / step), 0);
  return Array.from({ length }, (_, i) => s + i * step);
};

export const chunk = <T>(array: T[], size: number): T[][] => {
  return Array.from({ length: Math.ceil(array.length / size) }, (_, i) =>
    array.slice(i * size, i * size + size)
  );
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const partition = <T>(array: T[], predicate: (item: T) => boolean): [T[], T[]] => {
  return array.reduce(
    (acc, item) => {
      acc[predicate(item) ? 0 : 1].push(item);
      return acc;
    },
    [[], []] as [T[], T[]]
  );
};

export const flatten = <T>(array: (T | T[])[]): T[] => {
  return array.reduce((acc: T[], val) => acc.concat(val), []);
};