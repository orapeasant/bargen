import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  retryText?: string;
  variant?: 'inline' | 'card';
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  retryText = 'Try again',
  variant = 'card',
}) => {
  const containerClass = variant === 'card' 
    ? 'bg-red-50 border border-red-200 rounded-lg p-4 items-center'
    : 'flex-row items-center';

  return (
    <View className={containerClass}>
      <Ionicons 
        name="warning-outline" 
        size={variant === 'card' ? 24 : 20} 
        color="#DC2626" 
        className={variant === 'card' ? 'mb-2' : 'mr-2'}
      />
      
      <Text 
        className={`text-red-700 ${variant === 'card' ? 'text-center mb-3' : 'flex-1'}`}
      >
        {message}
      </Text>
      
      {onRetry && (
        <TouchableOpacity
          className="bg-red-600 px-4 py-2 rounded-lg"
          onPress={onRetry}
        >
          <Text className="text-white font-medium text-sm">{retryText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ErrorMessage;