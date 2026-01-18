import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Input, Card } from '@/components/ui';
import { useCreateEntity } from '@/hooks';
import { CreateEntityForm } from '@/types';
import { ENTITY_COLORS } from '@/constants';

const CreateEntityScreen: React.FC = () => {
  const navigation = useNavigation();
  const createEntityMutation = useCreateEntity();
  
  const [formData, setFormData] = useState<CreateEntityForm>({
    name: '',
    description: '',
    color: ENTITY_COLORS[0],
  });
  
  const [errors, setErrors] = useState<{
    name?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Entity name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Entity name must be at least 2 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateEntity = async () => {
    if (!validateForm()) return;
    
    try {
      await createEntityMutation.mutateAsync({
        name: formData.name.trim(),
        description: formData.description?.trim() || null,
        color: formData.color,
      });
      
      Alert.alert(
        'Success',
        `Entity "${formData.name}" created successfully!`,
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create entity');
    }
  };

  const renderColorPicker = () => (
    <View>
      <Text className="text-sm font-medium text-secondary-700 mb-3">
        Choose Color
      </Text>
      
      <View className="flex-row flex-wrap gap-3">
        {ENTITY_COLORS.map((color) => (
          <TouchableOpacity
            key={color}
            className={`w-10 h-10 rounded-full border-2 ${
              formData.color === color 
                ? 'border-secondary-400' 
                : 'border-secondary-200'
            }`}
            style={{ backgroundColor: color }}
            onPress={() => setFormData({ ...formData, color })}
          >
            {formData.color === color && (
              <View className="flex-1 items-center justify-center">
                <View className="w-3 h-3 bg-white rounded-full" />
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }}>
          <View className="flex-1 px-6 py-4">
            <Text className="text-2xl font-bold text-secondary-900 mb-2">
              Create New Entity
            </Text>
            <Text className="text-secondary-600 mb-8">
              Entities help you organize your barcodes into logical groups.
            </Text>

            <Card variant="default" padding="lg">
              <Input
                label="Entity Name"
                placeholder="Enter entity name (e.g., Personal, Work, Products)"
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
                label="Description (Optional)"
                placeholder="Add a description for this entity"
                value={formData.description || ''}
                onChangeText={(text) => 
                  setFormData({ ...formData, description: text })
                }
                multiline
                numberOfLines={3}
              />
              
              {renderColorPicker()}
            </Card>
            
            {/* Preview */}
            <Card variant="outline" padding="md" style={{ marginTop: 16 }}>
              <Text className="text-sm font-medium text-secondary-700 mb-2">
                Preview
              </Text>
              
              <View className="flex-row items-center">
                <View
                  className="w-4 h-4 rounded-full mr-3"
                  style={{ backgroundColor: formData.color }}
                />
                
                <View className="flex-1">
                  <Text className="text-lg font-semibold text-secondary-900">
                    {formData.name || 'Entity Name'}
                  </Text>
                  
                  {formData.description && (
                    <Text className="text-secondary-600 text-sm mt-1">
                      {formData.description}
                    </Text>
                  )}
                </View>
              </View>
            </Card>
            
            <View className="mt-8">
              <Button
                title="Create Entity"
                onPress={handleCreateEntity}
                loading={createEntityMutation.isPending}
                disabled={createEntityMutation.isPending}
                variant="primary"
                size="lg"
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateEntityScreen;