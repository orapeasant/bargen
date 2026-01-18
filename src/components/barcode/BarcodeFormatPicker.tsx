import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { BarcodeFormat } from '@/types';
import { BARCODE_FORMATS } from '@/constants';
import { BarcodeService } from '@/services/barcode';

interface BarcodeFormatPickerProps {
  selectedFormat: BarcodeFormat;
  onFormatChange: (format: BarcodeFormat) => void;
  data?: string;
  showSuggestions?: boolean;
}

const BarcodeFormatPicker: React.FC<BarcodeFormatPickerProps> = ({
  selectedFormat,
  onFormatChange,
  data = '',
  showSuggestions = true,
}) => {
  const allFormats = Object.keys(BARCODE_FORMATS) as BarcodeFormat[];
  const suggestedFormats = data ? BarcodeService.getSuggestedFormats(data) : [];
  
  const renderFormatOption = (format: BarcodeFormat, isSuggested: boolean = false) => {
    const formatInfo = BARCODE_FORMATS[format];
    const isSelected = selectedFormat === format;
    const validation = data ? BarcodeService.validateBarcodeData(data, format) : { isValid: true };

    const getContainerStyle = () => {
      let baseStyle = 'p-3 rounded-lg border-2 mb-2';
      
      if (isSelected) {
        baseStyle += ' border-primary-600 bg-primary-50';
      } else if (!validation.isValid) {
        baseStyle += ' border-red-300 bg-red-50 opacity-60';
      } else {
        baseStyle += ' border-secondary-200 bg-white';
      }
      
      return baseStyle;
    };

    return (
      <TouchableOpacity
        key={format}
        className={getContainerStyle()}
        onPress={() => validation.isValid && onFormatChange(format)}
        disabled={!validation.isValid}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <View className="flex-row items-center">
              <Text 
                className={`font-medium ${isSelected ? 'text-primary-900' : 'text-secondary-900'}`}
              >
                {formatInfo.label}
              </Text>
              {isSuggested && (
                <View className="ml-2 px-2 py-1 bg-green-100 rounded-full">
                  <Text className="text-green-700 text-xs font-medium">
                    Recommended
                  </Text>
                </View>
              )}
            </View>
            
            <Text 
              className={`text-sm mt-1 ${isSelected ? 'text-primary-700' : 'text-secondary-600'}`}
            >
              {formatInfo.description}
            </Text>
            
            <Text 
              className={`text-xs mt-1 ${isSelected ? 'text-primary-600' : 'text-secondary-500'}`}
            >
              Length: {formatInfo.minLength === formatInfo.maxLength 
                ? formatInfo.maxLength 
                : `${formatInfo.minLength}-${formatInfo.maxLength}`} characters
            </Text>
          </View>
          
          {/* Selection indicator */}
          <View className={`w-4 h-4 rounded-full border-2 ${
            isSelected 
              ? 'border-primary-600 bg-primary-600' 
              : 'border-secondary-300'
          }`}>
            {isSelected && (
              <View className="w-1.5 h-1.5 bg-white rounded-full m-auto" />
            )}
          </View>
        </View>
        
        {!validation.isValid && (
          <Text className="text-red-600 text-xs mt-2">
            {validation.error}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View>
      <Text className="text-base font-medium text-secondary-900 mb-3">
        Select Barcode Format
      </Text>
      
      <ScrollView className="max-h-96" showsVerticalScrollIndicator={false}>
        {/* Suggested formats first */}
        {showSuggestions && suggestedFormats.length > 0 && (
          <View className="mb-4">
            <Text className="text-sm font-medium text-green-700 mb-2">
              Recommended for your data:
            </Text>
            {suggestedFormats.map(format => renderFormatOption(format, true))}
          </View>
        )}
        
        {/* All formats */}
        {showSuggestions && suggestedFormats.length > 0 && (
          <Text className="text-sm font-medium text-secondary-700 mb-2">
            All formats:
          </Text>
        )}
        
        {allFormats
          .filter(format => !suggestedFormats.includes(format))
          .map(format => renderFormatOption(format, false))
        }
      </ScrollView>
    </View>
  );
};

export default BarcodeFormatPicker;