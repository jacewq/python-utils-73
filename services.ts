interface ProcessingTask {
  id: string;
  payload: any;
  priority: number;
}

interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export class DataProcessingService {
  /**
   * Validates individual task objects before execution
   */
  private validateTask(task: ProcessingTask): ValidationResult {
    if (!task.id || typeof task.id !== 'string') {
      return { isValid: false, error: 'invalid or missing task identifier' };
    }
    if (task.payload === undefined || task.payload === null) {
      return { isValid: false, error: 'payload data cannot be null' };
    }
    if (typeof task.priority !== 'number' || task.priority < 0) {
      return { isValid: false, error: 'priority must be a positive number' };
    }
    return { isValid: true };
  }

  /**
   * Main processing loop with integrated input validation
   */
  public async runQueue(tasks: ProcessingTask[]): Promise<number> {
    let processedCount = 0;

    for (const task of tasks) {
      const validation = this.validateTask(task);

      if (!validation.isValid) {
        console.warn(`Validation failed: ${validation.error}`);
        continue;
      }

      try {
        this.performOperation(task);
        processedCount++;
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error(`Task ${task.id} failed: ${message}`);
      }
    }

    return processedCount;
  }

  private performOperation(task: ProcessingTask): void {
    // Simulation of utility execution within the pipeline
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] processing node: ${task.id}`);
  }
}