import React from 'react';
import { View, ViewStyle } from 'react-native';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'outline';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'md',
  style,
}) => {
  const getCardStyle = (): string => {
    const baseStyle = 'rounded-xl';
    
    // Padding styles
    const paddingStyles = {
      none: '',
      sm: 'p-3',
      md: 'p-4',
      lg: 'p-6',
    };

    // Variant styles
    const variantStyles = {
      default: 'bg-white',
      elevated: 'bg-white shadow-medium',
      outline: 'bg-white border border-secondary-200',
    };

    return `${baseStyle} ${paddingStyles[padding]} ${variantStyles[variant]}`;
  };

  return (
    <View className={getCardStyle()} style={style}>
      {children}
    </View>
  );
};

export default Card;