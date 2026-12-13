export interface ProcessResult {
  success: boolean;
  output: string;
  timestamp: number;
}

/**
 * sanitizes input strings by stripping control characters
 */
export const sanitizeInput = (input: string): string => {
  return input.replace(/[\x00-\x1F\x7F-\x9F]/g, '');
};

/**
 * formats execution output with metadata
 */
export const formatProcessOutput = (data: string): ProcessResult => {
  return {
    success: true,
    output: data.trim(),
    timestamp: Date.now()
  };
};

/**
 * validates utility configurations
 */
export const validateConfig = (config: Record<string, any>): boolean => {
  return config !== null && typeof config === 'object' && Object.keys(config).length > 0;
};

/**
 * executes cleanup tasks for environment resources
 */
export const cleanupResources = (resourceList: string[]): void => {
  resourceList.forEach((res) => {
    console.log(`cleaning up resource: ${res}`);
  });
};