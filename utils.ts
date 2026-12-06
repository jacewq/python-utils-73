export interface ProcessingConfig {
  id: string;
  value: number;
  enabled: boolean;
}

export const validateConfig = (item: unknown): item is ProcessingConfig => {
  if (typeof item !== 'object' || item === null) return false;
  const { id, value, enabled } = item as any;
  return (
    typeof id === 'string' &&
    typeof value === 'number' &&
    typeof enabled === 'boolean'
  );
};

export const processData = (items: unknown[]): void => {
  for (const item of items) {
    if (!validateConfig(item)) {
      console.warn('Skipping invalid configuration record');
      continue;
    }

    if (item.enabled) {
      console.log(`Processing item ${item.id} with value ${item.value}`);
    }
  }
};

export const sanitizeInput = (input: unknown[]): unknown[] => {
  return input.filter((i): i is ProcessingConfig => validateConfig(i));
};