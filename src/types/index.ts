import { Database } from './supabase';

// Supabase types
export type Tables<T extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][T]['Row'];

export type TablesInsert<T extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][T]['Insert'];

export type TablesUpdate<T extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][T]['Update'];

// App specific types
export interface Profile extends Tables<'profiles'> {}
export interface Entity extends Tables<'entities'> {}
export interface Barcode extends Tables<'barcodes'> {}

// Barcode formats
export type BarcodeFormat = 
  | 'QR'
  | 'CODE128'
  | 'CODE39'
  | 'EAN13'
  | 'EAN8'
  | 'UPC';

// Navigation types
export type RootStackParamList = {
  '(tabs)': undefined;
  'auth/login': undefined;
  'auth/register': undefined;
  'auth/forgot-password': undefined;
  'entities/create': undefined;
  'entities/[id]': { id: string };
  'barcodes/create': { entityId: string };
  'barcodes/[id]': { id: string };
  'profile/index': undefined;
};

// Form types
export interface CreateEntityForm {
  name: string;
  description?: string;
  color?: string;
}

export interface CreateBarcodeForm {
  name: string;
  data: string;
  format: BarcodeFormat;
  description?: string;
}

// Auth types
export interface AuthError {
  message: string;
  code?: string;
}

export interface AuthSession {
  user: any;
  session: any;
}

// UI types
export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
}