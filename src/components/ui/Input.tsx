import React from 'react';
import { View, Text, TextInput, ViewStyle, TextStyle } from 'react-native';
import { InputProps } from '@/types';

const Input: React.FC<
  InputProps & {
    containerStyle?: ViewStyle;
    inputStyle?: TextStyle;
    labelStyle?: TextStyle;
    errorStyle?: TextStyle;
  }
> = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
}) => {
  const getInputStyle = (): string => {
    const baseStyle = 'border rounded-lg px-3 py-3 text-base';
    
    if (error) {
      return `${baseStyle} border-red-500 bg-red-50 text-red-900`;
    }
    
    return `${baseStyle} border-secondary-300 bg-white text-secondary-900 focus:border-primary-600 focus:bg-white`;
  };

  return (
    <View className="mb-4" style={containerStyle}>
      {label && (
        <Text 
          className="text-sm font-medium text-secondary-700 mb-1" 
          style={labelStyle}
        >
          {label}
        </Text>
      )}
      
      <TextInput
        className={getInputStyle()}
        style={[
          multiline && { minHeight: numberOfLines ? numberOfLines * 20 + 24 : 80 },
          inputStyle,
        ]}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        multiline={multiline}
        numberOfLines={multiline ? numberOfLines : 1}
        textAlignVertical={multiline ? 'top' : 'center'}
        autoCapitalize={secureTextEntry ? 'none' : 'sentences'}
        autoCorrect={!secureTextEntry}
      />
      
      {error && (
        <Text 
          className="text-sm text-red-600 mt-1" 
          style={errorStyle}
        >
          {error}
        </Text>
      )}
    </View>
  );
};

export default Input;