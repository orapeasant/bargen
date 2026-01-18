import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  RefreshControl,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Loading, ErrorMessage, Button } from '@/components/ui';
import { BarcodePreview } from '@/components/barcode';
import { useEntity, useBarcodes } from '@/hooks';
import { Barcode } from '@/types';

interface RouteParams {
  id: string;
}

const EntityDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { id: entityId } = route.params as RouteParams;
  
  const { data: entity, isLoading: entityLoading, error: entityError } = useEntity(entityId);
  const { data: barcodes, isLoading: barcodesLoading, error: barcodesError, refetch } = useBarcodes(entityId);

  const handleCreateBarcode = () => {
    navigation.navigate('barcodes/create' as never, { entityId } as never);
  };

  const handleBarcodePress = (barcode: Barcode) => {
    navigation.navigate('barcodes/[id]' as never, { id: barcode.id } as never);
  };

  const renderBarcode = ({ item: barcode }: { item: Barcode }) => (
    <BarcodePreview
      barcode={barcode}
      onEdit={() => handleBarcodePress(barcode)}
      size={150}
      showActions
    />
  );

  const renderEmptyState = () => (
    <View className="flex-1 justify-center items-center px-6">
      <View className="w-24 h-24 bg-primary-100 rounded-full items-center justify-center mb-4">
        <Ionicons name="qr-code-outline" size={32} color="#3B82F6" />
      </View>
      
      <Text className="text-xl font-semibold text-secondary-900 mb-2 text-center">
        No Barcodes Yet
      </Text>
      
      <Text className="text-secondary-600 text-center mb-8 leading-6">
        Create your first barcode in this entity to get started.
      </Text>
      
      <Button
        title="Create First Barcode"
        onPress={handleCreateBarcode}
        variant="primary"
        size="lg"
      />
    </View>
  );

  if (entityLoading || barcodesLoading) {
    return <Loading text="Loading entity..." />;
  }

  if (entityError || barcodesError) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center px-6">
          <ErrorMessage
            message="Failed to load entity"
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
        {entity && (
          <View className="bg-white px-6 py-4 border-b border-secondary-200">
            <View className="flex-row items-center mb-2">
              <View
                className="w-4 h-4 rounded-full mr-3"
                style={{ backgroundColor: entity.color }}
              />
              <Text className="text-2xl font-bold text-secondary-900 flex-1">
                {entity.name}
              </Text>
              
              <TouchableOpacity
                className="bg-primary-600 px-4 py-2 rounded-lg flex-row items-center"
                onPress={handleCreateBarcode}
              >
                <Ionicons name="add" size={18} color="white" />
                <Text className="text-white font-medium ml-1">New Barcode</Text>
              </TouchableOpacity>
            </View>
            
            {entity.description && (
              <Text className="text-secondary-600 mb-2">
                {entity.description}
              </Text>
            )}
            
            <Text className="text-secondary-500 text-sm">
              {barcodes?.length || 0} barcode{barcodes?.length === 1 ? '' : 's'}
            </Text>
          </View>
        )}

        {/* Barcodes List */}
        {!barcodes || barcodes.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={barcodes}
            renderItem={renderBarcode}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              padding: 16,
              paddingBottom: 32,
            }}
            refreshControl={
              <RefreshControl
                refreshing={barcodesLoading}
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

export default EntityDetailScreen;