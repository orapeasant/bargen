import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Clipboard from '@react-native-clipboard/clipboard';
import BarcodeGenerator from './BarcodeGenerator';
import { Card, Button } from '@/components/ui';
import { Barcode } from '@/types';

interface BarcodePreviewProps {
  barcode: Barcode;
  onEdit?: (barcode: Barcode) => void;
  onDelete?: (barcode: Barcode) => void;
  size?: number;
  showActions?: boolean;
}

const BarcodePreview: React.FC<BarcodePreviewProps> = ({
  barcode,
  onEdit,
  onDelete,
  size = 200,
  showActions = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleCopyData = async () => {
    try {
      await Clipboard.setString(barcode.data);
      Alert.alert('Copied', 'Barcode data copied to clipboard');
    } catch (error) {
      Alert.alert('Error', 'Failed to copy barcode data');
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${barcode.name}: ${barcode.data}`,
        title: `Barcode: ${barcode.name}`,
      });
    } catch (error) {
      console.error('Error sharing barcode:', error);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Barcode',
      `Are you sure you want to delete "${barcode.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => onDelete?.(barcode),
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <Card variant="elevated" padding="md">
      {/* Header */}
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1 mr-3">
          <Text className="text-lg font-semibold text-secondary-900">
            {barcode.name}
          </Text>
          <Text className="text-sm text-secondary-600 mt-1">
            {barcode.format} • Created {formatDate(barcode.created_at)}
          </Text>
        </View>
        
        {showActions && (
          <View className="flex-row gap-2">
            <TouchableOpacity
              className="p-2 rounded-full bg-secondary-100"
              onPress={() => setIsExpanded(!isExpanded)}
            >
              <Ionicons
                name={isExpanded ? 'chevron-up' : 'chevron-down'}
                size={16}
                color="#6B7280"
              />
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Barcode Display */}
      <View className="items-center py-4 bg-gray-50 rounded-lg mb-4">
        <BarcodeGenerator
          data={barcode.data}
          format={barcode.format as any}
          size={size}
          showError={false}
        />
      </View>

      {/* Barcode Data */}
      <View className="mb-4">
        <Text className="text-sm font-medium text-secondary-700 mb-1">
          Data
        </Text>
        <TouchableOpacity
          className="flex-row items-center justify-between p-3 bg-secondary-50 rounded-lg"
          onPress={handleCopyData}
        >
          <Text 
            className="text-secondary-900 flex-1 font-mono text-sm"
            numberOfLines={isExpanded ? undefined : 1}
          >
            {barcode.data}
          </Text>
          <Ionicons name="copy-outline" size={16} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Description */}
      {barcode.description && (
        <View className="mb-4">
          <Text className="text-sm font-medium text-secondary-700 mb-1">
            Description
          </Text>
          <Text className="text-secondary-600 text-sm">
            {barcode.description}
          </Text>
        </View>
      )}

      {/* Actions */}
      {showActions && isExpanded && (
        <View className="flex-row gap-2 pt-2 border-t border-secondary-200">
          <Button
            title="Share"
            variant="outline"
            size="sm"
            onPress={handleShare}
            style={{ flex: 1 }}
          />
          {onEdit && (
            <Button
              title="Edit"
              variant="secondary"
              size="sm"
              onPress={() => onEdit(barcode)}
              style={{ flex: 1 }}
            />
          )}
          {onDelete && (
            <TouchableOpacity
              className="px-3 py-2 rounded-lg bg-red-100 items-center justify-center"
              onPress={handleDelete}
              style={{ minHeight: 36 }}
            >
              <Ionicons name="trash-outline" size={16} color="#DC2626" />
            </TouchableOpacity>
          )}
        </View>
      )}
    </Card>
  );
};

export default BarcodePreview;