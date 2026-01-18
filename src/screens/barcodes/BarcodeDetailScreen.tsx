import React from 'react';
import {
  View,
  SafeAreaView,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Loading, ErrorMessage } from '@/components/ui';
import { BarcodePreview } from '@/components/barcode';
import { useBarcode } from '@/hooks';

interface RouteParams {
  id: string;
}

const BarcodeDetailScreen: React.FC = () => {
  const route = useRoute();
  const { id: barcodeId } = route.params as RouteParams;
  
  const { data: barcode, isLoading, error, refetch } = useBarcode(barcodeId);

  if (isLoading) {
    return <Loading text="Loading barcode..." />;
  }

  if (error || !barcode) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center px-6">
          <ErrorMessage
            message="Failed to load barcode"
            onRetry={() => refetch()}
            retryText="Try Again"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      <View className="flex-1 px-6 py-4">
        <BarcodePreview
          barcode={barcode}
          size={250}
          showActions
        />
      </View>
    </SafeAreaView>
  );
};

export default BarcodeDetailScreen;