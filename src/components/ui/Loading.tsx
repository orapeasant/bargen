import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingProps {
  size?: 'small' | 'large';
  text?: string;
  color?: string;
  centered?: boolean;
}

const Loading: React.FC<LoadingProps> = ({
  size = 'large',
  text,
  color = '#3B82F6',
  centered = true,
}) => {
  const containerClass = centered 
    ? 'flex-1 justify-center items-center' 
    : 'flex-row items-center';

  return (
    <View className={containerClass}>
      <ActivityIndicator size={size} color={color} />
      {text && (
        <Text className={`text-secondary-600 ${centered ? 'mt-3 text-center' : 'ml-2'}`}>
          {text}
        </Text>
      )}
    </View>
  );
};

export default Loading;