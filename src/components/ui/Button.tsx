import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { ButtonProps } from '@/types';

const Button: React.FC<ButtonProps & { style?: ViewStyle; textStyle?: TextStyle }> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const getButtonStyle = (): string => {
    const baseStyle = 'rounded-lg flex-row items-center justify-center';
    
    // Size styles
    const sizeStyles = {
      sm: 'px-3 py-2 min-h-[36px]',
      md: 'px-4 py-3 min-h-[44px]',
      lg: 'px-6 py-4 min-h-[52px]',
    };

    // Variant styles
    const variantStyles = {
      primary: disabled || loading 
        ? 'bg-primary-300' 
        : 'bg-primary-600 active:bg-primary-700',
      secondary: disabled || loading 
        ? 'bg-secondary-200 border border-secondary-300' 
        : 'bg-secondary-100 border border-secondary-300 active:bg-secondary-200',
      outline: disabled || loading 
        ? 'border border-secondary-300' 
        : 'border border-primary-600 active:bg-primary-50',
      ghost: disabled || loading 
        ? '' 
        : 'active:bg-secondary-100',
    };

    return `${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]}`;
  };

  const getTextStyle = (): string => {
    const baseStyle = 'font-medium text-center';
    
    // Size text styles
    const sizeTextStyles = {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    };

    // Variant text styles
    const variantTextStyles = {
      primary: disabled || loading ? 'text-white' : 'text-white',
      secondary: disabled || loading ? 'text-secondary-400' : 'text-secondary-700',
      outline: disabled || loading ? 'text-secondary-400' : 'text-primary-600',
      ghost: disabled || loading ? 'text-secondary-400' : 'text-secondary-700',
    };

    return `${baseStyle} ${sizeTextStyles[size]} ${variantTextStyles[variant]}`;
  };

  return (
    <TouchableOpacity
      className={getButtonStyle()}
      style={style}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? 'white' : '#6B7280'}
          className="mr-2"
        />
      )}
      <Text className={getTextStyle()} style={textStyle}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;