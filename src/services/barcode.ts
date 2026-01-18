import { BarcodeFormat } from '@/types';
import { BARCODE_FORMATS } from '@/constants';

export class BarcodeService {
  /**
   * Validate barcode data based on format
   */
  static validateBarcodeData(
    data: string,
    format: BarcodeFormat
  ): { isValid: boolean; error?: string } {
    if (!data || data.trim().length === 0) {
      return { isValid: false, error: 'Barcode data cannot be empty' };
    }

    const formatSpec = BARCODE_FORMATS[format];
    const trimmedData = data.trim();

    // Check length constraints
    if (trimmedData.length < formatSpec.minLength) {
      return {
        isValid: false,
        error: `${formatSpec.label} requires at least ${formatSpec.minLength} character${formatSpec.minLength > 1 ? 's' : ''}`,
      };
    }

    if (trimmedData.length > formatSpec.maxLength) {
      return {
        isValid: false,
        error: `${formatSpec.label} supports maximum ${formatSpec.maxLength} character${formatSpec.maxLength > 1 ? 's' : ''}`,
      };
    }

    // Check format-specific patterns
    if ('pattern' in formatSpec && formatSpec.pattern) {
      if (!formatSpec.pattern.test(trimmedData)) {
        switch (format) {
          case 'EAN13':
            return {
              isValid: false,
              error: 'EAN-13 must contain exactly 13 digits',
            };
          case 'EAN8':
            return {
              isValid: false,
              error: 'EAN-8 must contain exactly 8 digits',
            };
          case 'UPC':
            return {
              isValid: false,
              error: 'UPC-A must contain exactly 12 digits',
            };
          default:
            return {
              isValid: false,
              error: `Invalid format for ${formatSpec.label}`,
            };
        }
      }
    }

    // Additional validation for CODE39 (alphanumeric + specific symbols)
    if (format === 'CODE39') {
      const validChars = /^[A-Z0-9\-. $\/+%]*$/;
      if (!validChars.test(trimmedData.toUpperCase())) {
        return {
          isValid: false,
          error: 'Code 39 supports A-Z, 0-9, and symbols: - . $ / + %',
        };
      }
    }

    return { isValid: true };
  }

  /**
   * Get barcode format suggestions based on data
   */
  static getSuggestedFormats(data: string): BarcodeFormat[] {
    const suggestions: BarcodeFormat[] = [];
    const trimmedData = data.trim();

    // QR codes work for any data
    suggestions.push('QR');

    // Check for numeric-only data
    if (/^\d+$/.test(trimmedData)) {
      if (trimmedData.length === 13) suggestions.push('EAN13');
      if (trimmedData.length === 8) suggestions.push('EAN8');
      if (trimmedData.length === 12) suggestions.push('UPC');
    }

    // Check for CODE39 compatibility
    if (/^[A-Z0-9\-. $\/+%]*$/i.test(trimmedData) && trimmedData.length <= 43) {
      suggestions.push('CODE39');
    }

    // CODE128 supports alphanumeric
    if (trimmedData.length <= 80) {
      suggestions.push('CODE128');
    }

    return suggestions;
  }

  /**
   * Calculate barcode size based on data length and format
   */
  static calculateOptimalSize(
    data: string,
    format: BarcodeFormat,
    containerWidth: number = 300
  ): { width: number; height: number } {
    const baseSize = Math.min(containerWidth - 40, 300); // Leave some margin

    switch (format) {
      case 'QR':
        // QR codes are square
        return { width: baseSize, height: baseSize };
      
      case 'CODE128':
      case 'CODE39':
        // Linear barcodes are wider than they are tall
        const width = Math.max(200, Math.min(baseSize, data.length * 15));
        return { width, height: 100 };
      
      case 'EAN13':
      case 'EAN8':
      case 'UPC':
        // Standard retail barcode dimensions
        return { width: 200, height: 100 };
      
      default:
        return { width: baseSize, height: baseSize };
    }
  }

  /**
   * Generate barcode display props for rendering
   */
  static getBarcodeDisplayProps(format: BarcodeFormat) {
    switch (format) {
      case 'QR':
        return {
          backgroundColor: 'white',
          color: 'black',
          logoSize: 50,
          logoMargin: 2,
        };
      
      case 'CODE128':
      case 'CODE39':
      case 'EAN13':
      case 'EAN8':
      case 'UPC':
        return {
          width: 2,
          height: 100,
          displayValue: true,
          fontSize: 14,
          textColor: '#000000',
          backgroundColor: '#FFFFFF',
        };
      
      default:
        return {};
    }
  }
}