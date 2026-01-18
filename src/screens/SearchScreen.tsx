import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { Input, Loading, Card } from '@/components/ui';
import { BarcodePreview } from '@/components/barcode';
import { useAllUserBarcodes } from '@/hooks';
import { Ionicons } from '@expo/vector-icons';

const SearchScreen: React.FC = () => {
  const { data: barcodes, isLoading } = useAllUserBarcodes();
  const [searchQuery, setSearchQuery] = useState('');

  // Filter barcodes based on search query
  const filteredBarcodes = barcodes?.filter(barcode => {
    const query = searchQuery.toLowerCase();
    return (
      barcode.name.toLowerCase().includes(query) ||
      barcode.data.toLowerCase().includes(query) ||
      barcode.entity_name.toLowerCase().includes(query) ||
      (barcode.description && barcode.description.toLowerCase().includes(query))
    );
  }) || [];

  const renderBarcode = ({ item: barcode }: { item: any }) => (
    <Card variant="default" padding="none" style={{ marginBottom: 12 }}>
      <BarcodePreview
        barcode={barcode}
        size={120}
        showActions={false}
      />
      <View className="px-4 pb-3">
        <Text className="text-xs text-secondary-500">
          in {barcode.entity_name}
        </Text>
      </View>
    </Card>
  );

  const renderEmptyState = () => (
    <View className="flex-1 justify-center items-center px-6">
      <View className="w-24 h-24 bg-secondary-100 rounded-full items-center justify-center mb-4">
        <Ionicons 
          name={searchQuery ? "search-outline" : "qr-code-outline"} 
          size={32} 
          color="#6B7280" 
        />
      </View>
      
      <Text className="text-xl font-semibold text-secondary-900 mb-2 text-center">
        {searchQuery ? 'No Results Found' : 'Search Your Barcodes'}
      </Text>
      
      <Text className="text-secondary-600 text-center leading-6">
        {searchQuery 
          ? `No barcodes match "${searchQuery}"` 
          : 'Type in the search box to find your barcodes by name, data, or entity.'}
      </Text>
    </View>
  );

  if (isLoading) {
    return <Loading text="Loading barcodes..." />;
  }

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      <View className="flex-1">
        {/* Search Header */}
        <View className="bg-white px-6 py-4 border-b border-secondary-200">
          <Input
            placeholder="Search barcodes..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            containerStyle={{ marginBottom: 0 }}
          />
          
          {searchQuery && (
            <Text className="text-secondary-600 text-sm mt-2">
              {filteredBarcodes.length} result{filteredBarcodes.length !== 1 ? 's' : ''} found
            </Text>
          )}
        </View>

        {/* Results */}
        {filteredBarcodes.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={filteredBarcodes}
            renderItem={renderBarcode}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              padding: 16,
              paddingBottom: 32,
            }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default SearchScreen;