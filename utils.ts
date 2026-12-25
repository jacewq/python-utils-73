/**
 * Python-style utility functions for TypeScript
 */

export function range(start: number, stop?: number, step: number = 1): number[] {
    if (stop === undefined) {
        stop = start;
        start = 0;
    }
    
    const result: number[] = [];
    if (step > 0) {
        for (let i = start; i < stop; i += step) {
            result.push(i);
        }
    } else if (step < 0) {
        for (let i = start; i > stop; i += step) {
            result.push(i);
        }
    }
    return result;
}

export function chunk<T>(array: T[], size: number = 1): T[][] {
    if (size <= 0) {
        throw new Error('Chunk size must be greater than 0');
    }
    
    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    return result;
}

export function compact<T>(array: (T | null | undefined | false | 0 | '')[]): T[] {
    return array.filter((item): item is T => Boolean(item));
}

export function groupBy<T, K extends keyof any>(array: T[], key: (item: T) => K): Record<K, T[]> {
    return array.reduce((acc, item) => {
        const groupKey = key(item);
        if (!acc[groupKey]) {
            acc[groupKey] = [];
        }
        acc[groupKey].push(item);
        return acc;
    }, {} as Record<K, T[]>);
}
