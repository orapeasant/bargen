import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Loading, ErrorMessage, Button } from '@/components/ui';
import { useEntities, useDeleteEntity } from '@/hooks';
import { Entity } from '@/types';
import { ENTITY_COLORS } from '@/constants';

const EntitiesListScreen: React.FC = () => {
  const navigation = useNavigation();
  const { data: entities, isLoading, error, refetch } = useEntities();
  const deleteEntityMutation = useDeleteEntity();

  const handleCreateEntity = () => {
    navigation.navigate('entities/create' as never);
  };

  const handleEntityPress = (entity: Entity) => {
    navigation.navigate('entities/[id]' as never, { id: entity.id } as never);
  };

  const handleDeleteEntity = (entity: Entity) => {
    Alert.alert(
      'Delete Entity',
      `Are you sure you want to delete "${entity.name}"? This will also delete all barcodes in this entity.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteEntityMutation.mutateAsync(entity.id);
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to delete entity');
            }
          },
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

  const renderEntity = ({ item: entity }: { item: Entity }) => {
    return (
      <TouchableOpacity
        onPress={() => handleEntityPress(entity)}
        activeOpacity={0.7}
      >
        <Card variant="elevated" padding="md" style={{ marginBottom: 12 }}>
          <View className="flex-row items-center justify-between">
            <View className="flex-1 flex-row items-center">
              {/* Color indicator */}
              <View
                className="w-4 h-4 rounded-full mr-3"
                style={{ backgroundColor: entity.color }}
              />
              
              <View className="flex-1">
                <Text className="text-lg font-semibold text-secondary-900">
                  {entity.name}
                </Text>
                
                {entity.description && (
                  <Text 
                    className="text-secondary-600 text-sm mt-1" 
                    numberOfLines={2}
                  >
                    {entity.description}
                  </Text>
                )}
                
                <Text className="text-secondary-500 text-xs mt-2">
                  Created {formatDate(entity.created_at)}
                </Text>
              </View>
            </View>
            
            <View className="flex-row items-center ml-3">
              <TouchableOpacity
                className="p-2 rounded-full bg-red-100 mr-2"
                onPress={() => handleDeleteEntity(entity)}
              >
                <Ionicons name="trash-outline" size={16} color="#DC2626" />
              </TouchableOpacity>
              
              <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
            </View>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  const renderEmptyState = () => (
    <View className="flex-1 justify-center items-center px-6">
      <View className="w-24 h-24 bg-primary-100 rounded-full items-center justify-center mb-4">
        <Ionicons name="grid-outline" size={32} color="#3B82F6" />
      </View>
      
      <Text className="text-xl font-semibold text-secondary-900 mb-2 text-center">
        No Entities Yet
      </Text>
      
      <Text className="text-secondary-600 text-center mb-8 leading-6">
        Create your first entity to start organizing your barcodes.
        Entities help you group related barcodes together.
      </Text>
      
      <Button
        title="Create Your First Entity"
        onPress={handleCreateEntity}
        variant="primary"
        size="lg"
      />
    </View>
  );

  if (isLoading) {
    return <Loading text="Loading entities..." />;
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center px-6">
          <ErrorMessage
            message="Failed to load entities"
            onRetry={() => refetch()}
            retryText="Try Again"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      <View className="flex-1">
        {/* Header */}
        <View className="bg-white px-6 py-4 border-b border-secondary-200">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-2xl font-bold text-secondary-900">
                My Entities
              </Text>
              <Text className="text-secondary-600 text-sm">
                {entities?.length || 0} entit{entities?.length === 1 ? 'y' : 'ies'}
              </Text>
            </View>
            
            <TouchableOpacity
              className="bg-primary-600 px-4 py-2 rounded-lg flex-row items-center"
              onPress={handleCreateEntity}
            >
              <Ionicons name="add" size={18} color="white" />
              <Text className="text-white font-medium ml-1">New</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Entities List */}
        {!entities || entities.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={entities}
            renderItem={renderEntity}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              padding: 16,
              paddingBottom: 32,
            }}
            refreshControl={
              <RefreshControl
                refreshing={isLoading}
                onRefresh={refetch}
                colors={['#3B82F6']}
                tintColor="#3B82F6"
              />
            }
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default EntitiesListScreen;