// Environment variables
export const ENV = {
  SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL || '',
  SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '',
};

// App configuration
export const APP_CONFIG = {
  NAME: 'Bargen',
  VERSION: '1.0.0',
  SCHEME: 'bargen',
};

// Barcode formats with their specifications
export const BARCODE_FORMATS = {
  QR: {
    label: 'QR Code',
    description: 'Quick Response code - can store up to 4,296 characters',
    maxLength: 4296,
    minLength: 1,
  },
  CODE128: {
    label: 'Code 128',
    description: 'High-density linear barcode - alphanumeric',
    maxLength: 80,
    minLength: 1,
  },
  CODE39: {
    label: 'Code 39',
    description: 'Variable length discrete barcode - alphanumeric + symbols',
    maxLength: 43,
    minLength: 1,
  },
  EAN13: {
    label: 'EAN-13',
    description: 'European Article Number - 13 digits',
    maxLength: 13,
    minLength: 13,
    pattern: /^\d{13}$/,
  },
  EAN8: {
    label: 'EAN-8',
    description: 'European Article Number - 8 digits',
    maxLength: 8,
    minLength: 8,
    pattern: /^\d{8}$/,
  },
  UPC: {
    label: 'UPC-A',
    description: 'Universal Product Code - 12 digits',
    maxLength: 12,
    minLength: 12,
    pattern: /^\d{12}$/,
  },
} as const;

// Default entity colors
export const ENTITY_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Green
  '#F59E0B', // Yellow
  '#EF4444', // Red
  '#8B5CF6', // Purple
  '#06B6D4', // Cyan
  '#F97316', // Orange
  '#EC4899', // Pink
  '#6B7280', // Gray
  '#84CC16', // Lime
] as const;

// Storage keys
export const STORAGE_KEYS = {
  ONBOARDING_COMPLETE: 'onboarding_complete',
  LAST_SYNC: 'last_sync',
  OFFLINE_ENTITIES: 'offline_entities',
  OFFLINE_BARCODES: 'offline_barcodes',
} as const;

// Animation durations (in ms)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 250,
  SLOW: 400,
} as const;

// Screen dimensions breakpoints
export const BREAKPOINTS = {
  MOBILE_SM: 375,
  MOBILE_LG: 414,
  TABLET_SM: 768,
  TABLET_LG: 1024,
} as const;