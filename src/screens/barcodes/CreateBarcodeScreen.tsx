import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Button, Input, Card } from '@/components/ui';
import { BarcodeGenerator, BarcodeFormatPicker } from '@/components/barcode';
import { useCreateBarcode, useEntity } from '@/hooks';
import { CreateBarcodeForm, BarcodeFormat } from '@/types';
import { BarcodeService } from '@/services/barcode';

interface RouteParams {
  entityId: string;
}

const CreateBarcodeScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { entityId } = route.params as RouteParams;
  
  const { data: entity } = useEntity(entityId);
  const createBarcodeMutation = useCreateBarcode();
  
  const [formData, setFormData] = useState<CreateBarcodeForm>({
    name: '',
    data: '',
    format: 'QR',
    description: '',
  });
  
  const [errors, setErrors] = useState<{
    name?: string;
    data?: string;
  }>({});
  
  const [showPreview, setShowPreview] = useState(false);

  // Update preview visibility when data changes
  useEffect(() => {
    const validation = BarcodeService.validateBarcodeData(formData.data, formData.format);
    setShowPreview(formData.data.trim().length > 0 && validation.isValid);
  }, [formData.data, formData.format]);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Barcode name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Barcode name must be at least 2 characters';
    }
    
    if (!formData.data.trim()) {
      newErrors.data = 'Barcode data is required';
    } else {
      const validation = BarcodeService.validateBarcodeData(formData.data, formData.format);
      if (!validation.isValid) {
        newErrors.data = validation.error;
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateBarcode = async () => {
    if (!validateForm()) return;
    
    try {
      await createBarcodeMutation.mutateAsync({
        entityId,
        name: formData.name.trim(),
        data: formData.data.trim(),
        format: formData.format,
        description: formData.description?.trim() || undefined,
      });
      
      Alert.alert(
        'Success',
        `Barcode "${formData.name}" created successfully!`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create barcode');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }}>
          <View className="flex-1 px-6 py-4">
            <View className="mb-6">
              <Text className="text-2xl font-bold text-secondary-900 mb-1">
                Create New Barcode
              </Text>
              {entity && (
                <View className="flex-row items-center">
                  <Text className="text-secondary-600 mr-2">in</Text>
                  <View
                    className="w-3 h-3 rounded-full mr-2"
                    style={{ backgroundColor: entity.color }}
                  />
                  <Text className="text-secondary-700 font-medium">
                    {entity.name}
                  </Text>
                </View>
              )}
            </View>

            {/* Form */}
            <Card variant="default" padding="lg" style={{ marginBottom: 16 }}>
              <Input
                label="Barcode Name"
                placeholder="Enter barcode name (e.g., Username, Password, WiFi)"
                value={formData.name}
                onChangeText={(text) => {
                  setFormData({ ...formData, name: text });
                  if (errors.name) {
                    setErrors({ ...errors, name: undefined });
                  }
                }}
                error={errors.name}
              />
              
              <Input
                label="Barcode Data"
                placeholder="Enter the data to encode in the barcode"
                value={formData.data}
                onChangeText={(text) => {
                  setFormData({ ...formData, data: text });
                  if (errors.data) {
                    setErrors({ ...errors, data: undefined });
                  }
                }}
                error={errors.data}
                multiline
                numberOfLines={3}
              />
              
              <Input
                label="Description (Optional)"
                placeholder="Add a description for this barcode"
                value={formData.description || ''}
                onChangeText={(text) => 
                  setFormData({ ...formData, description: text })
                }
                multiline
                numberOfLines={2}
              />
            </Card>

            {/* Format Picker */}
            <Card variant="default" padding="lg" style={{ marginBottom: 16 }}>
              <BarcodeFormatPicker
                selectedFormat={formData.format}
                onFormatChange={(format: BarcodeFormat) => 
                  setFormData({ ...formData, format })
                }
                data={formData.data}
                showSuggestions
              />
            </Card>

            {/* Preview */}
            {showPreview && (
              <Card variant="outline" padding="lg" style={{ marginBottom: 16 }}>
                <Text className="text-lg font-semibold text-secondary-900 mb-4 text-center">
                  Preview
                </Text>
                
                <View className="items-center py-4 bg-gray-50 rounded-lg">
                  <BarcodeGenerator
                    data={formData.data}
                    format={formData.format}
                    size={200}
                    showError={false}
                  />
                </View>
                
                <Text className="text-center text-secondary-600 text-sm mt-2">
                  {formData.format} • {formData.data.length} character{formData.data.length !== 1 ? 's' : ''}
                </Text>
              </Card>
            )}
            
            <Button
              title="Create Barcode"
              onPress={handleCreateBarcode}
              loading={createBarcodeMutation.isPending}
              disabled={createBarcodeMutation.isPending || !formData.name.trim() || !formData.data.trim()}
              variant="primary"
              size="lg"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateBarcodeScreen;