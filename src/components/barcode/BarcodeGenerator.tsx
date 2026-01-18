import React from 'react';
import { View, Text } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { BarcodeFormat } from '@/types';
import { BarcodeService } from '@/services/barcode';
import { ErrorMessage } from '@/components/ui';

interface BarcodeGeneratorProps {
  data: string;
  format: BarcodeFormat;
  size?: number;
  containerWidth?: number;
  showError?: boolean;
  backgroundColor?: string;
  foregroundColor?: string;
}

const BarcodeGenerator: React.FC<BarcodeGeneratorProps> = ({
  data,
  format,
  size,
  containerWidth = 300,
  showError = true,
  backgroundColor = 'white',
  foregroundColor = 'black',
}) => {
  // Validate barcode data
  const validation = BarcodeService.validateBarcodeData(data, format);
  
  if (!validation.isValid && showError) {
    return (
      <ErrorMessage 
        message={validation.error || 'Invalid barcode data'} 
        variant="inline"
      />
    );
  }

  // Calculate optimal dimensions
  const dimensions = size 
    ? { width: size, height: size }
    : BarcodeService.calculateOptimalSize(data, format, containerWidth);

  const renderBarcode = () => {
    switch (format) {
      case 'QR':
        return (
          <View className="items-center justify-center" style={{ backgroundColor }}>
            <QRCode
              value={data}
              size={Math.min(dimensions.width, dimensions.height)}
              color={foregroundColor}
              backgroundColor={backgroundColor}
              logoSize={30}
              logoMargin={2}
              logoBorderRadius={15}
            />
          </View>
        );

      case 'CODE128':
      case 'CODE39':
      case 'EAN13':
      case 'EAN8':
      case 'UPC':
        // For linear barcodes, we'll use a fallback display
        // In a real app, you'd integrate react-native-barcode-builder here
        return (
          <View 
            className="items-center justify-center border border-gray-300 bg-white"
            style={{
              width: dimensions.width,
              height: dimensions.height,
              backgroundColor,
            }}
          >
            <Text className="text-xs text-gray-600 text-center mb-2">
              {format} Barcode
            </Text>
            <View className="flex-row items-center justify-center flex-wrap px-2">
              {/* Simple barcode visualization using vertical lines */}
              {data.split('').map((char, index) => {
                const width = (char.charCodeAt(0) % 4) + 1;
                return (
                  <View
                    key={index}
                    style={{
                      width,
                      height: 40,
                      backgroundColor: index % 2 === 0 ? foregroundColor : backgroundColor,
                      marginRight: 1,
                    }}
                  />
                );
              })}
            </View>
            <Text 
              className="text-xs mt-2 font-mono"
              style={{ color: foregroundColor }}
            >
              {data}
            </Text>
          </View>
        );

      default:
        return (
          <View className="items-center justify-center p-4 bg-gray-100 rounded-lg">
            <Text className="text-gray-600">Unsupported format: {format}</Text>
          </View>
        );
    }
  };

  return (
    <View className="items-center" testID="barcode-generator">
      {renderBarcode()}
    </View>
  );
};

export default BarcodeGenerator;