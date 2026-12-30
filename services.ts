/**
 * Configuration options for the text transformation service.
 */
interface TransformationOptions {
  trimWhitespace: boolean;
  caseType: 'snake' | 'camel' | 'pascal';
  suffix?: string;
}

/**
 * Service providing utility methods for data and string manipulation,
 * inspired by common Python string utilities.
 */
export class DataFormattingService {
  /**
   * Transforms a string based on specific formatting rules.
   * 
   * @param input - The original string to be processed.
   * @param options - Rules for whitespace, casing, and appending suffixes.
   * @returns The modified string output.
   */
  public formatString(input: string, options: TransformationOptions): string {
    let result = options.trimWhitespace ? input.trim() : input;

    switch (options.caseType) {
      case 'snake':
        result = result.replace(/[A-Z]/g, (match) => `_${match.toLowerCase()}`).replace(/^_/, '');
        break;
      case 'camel':
        result = result.replace(/([-_][a-z])/gi, ($1) =>
          $1.toUpperCase().replace('-', '').replace('_', '')
        );
        break;
      case 'pascal':
        const camel = result.replace(/([-_][a-z])/gi, ($1) =>
          $1.toUpperCase().replace('-', '').replace('_', '')
        );
        result = camel.charAt(0).toUpperCase() + camel.slice(1);
        break;
    }

    if (options.suffix) {
      result += options.suffix;
    }

    return result;
  }

  /**
   * Aggregates multiple values into a single string with a delimiter,
   * similar to Python's str.join() method.
   * 
   * @param items - A collection of strings or numbers to concatenate.
   * @param separator - The character string to use between elements.
   * @returns A delimited string of all provided items.
   */
  public joinElements(items: (string | number)[], separator: string = ', '): string {
    return items.map((item) => String(item)).join(separator);
  }
}