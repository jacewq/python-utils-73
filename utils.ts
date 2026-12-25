/**
 * Represents a key-value dictionary with string keys.
 */
export interface Dictionary<T> {
    [key: string]: T;
}

/**
 * Splits an array into chunks of the specified size.
 * 
 * @template T
 * @param {T[]} array - The array to split into chunks.
 * @param {number} size - The maximum size of each chunk.
 * @returns {T[][]} An array containing the chunked arrays.
 */
export function chunkArray<T>(array: T[], size: number): T[][] {
    if (size <= 0) {
        throw new Error('Chunk size must be greater than zero.');
    }

    const result: T[][] = [];
    for (let i = 0; i < array.length; i += size) {
        result.push(array.slice(i, i + size));
    }
    
    return result;
}

/**
 * Deep clones a simple JSON-serializable object.
 * 
 * @template T
 * @param {T} obj - The object to clone.
 * @returns {T} A deep copy of the original object.
 */
export function deepClone<T>(obj: T): T {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (Array.isArray(obj)) {
        const copy = [] as unknown as T;
        for (let i = 0; i < obj.length; i++) {
            (copy as unknown as any[])[i] = deepClone(obj[i]);
        }
        return copy;
    }

    const typedObj = obj as Dictionary<any>;
    const copy = {} as Dictionary<any>;
    for (const key of Object.keys(typedObj)) {
        if (Object.prototype.hasOwnProperty.call(typedObj, key)) {
            copy[key] = deepClone(typedObj[key]);
        }
    }

    return copy as T;
}
