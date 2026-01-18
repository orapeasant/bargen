import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card, Button } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';
import { APP_CONFIG } from '@/constants';

const ProfileScreen: React.FC = () => {
  const { user, signOut } = useAuthStore();

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const menuItems = [
    {
      title: 'Account Settings',
      icon: 'person-outline' as const,
      onPress: () => Alert.alert('Coming Soon', 'Account settings will be available in a future update.'),
    },
    {
      title: 'Privacy Policy',
      icon: 'shield-outline' as const,
      onPress: () => Alert.alert('Privacy Policy', 'Your privacy is important to us. We do not share your personal information with third parties.'),
    },
    {
      title: 'Terms of Service',
      icon: 'document-text-outline' as const,
      onPress: () => Alert.alert('Terms of Service', 'Please use Bargen responsibly and in accordance with applicable laws.'),
    },
    {
      title: 'Help & Support',
      icon: 'help-circle-outline' as const,
      onPress: () => Alert.alert('Help & Support', 'For support, please contact us at support@bargen.app'),
    },
  ];

  return (
    <SafeAreaView className="flex-1 bg-secondary-50">
      <ScrollView className="flex-1">
        <View className="px-6 py-8">
          {/* User Profile Card */}
          <Card variant="elevated" padding="lg" style={{ marginBottom: 24 }}>
            <View className="items-center">
              {/* Avatar */}
              <View className="w-20 h-20 bg-primary-600 rounded-full items-center justify-center mb-4">
                <Text className="text-white text-2xl font-bold">
                  {user?.email?.charAt(0).toUpperCase() || 'U'}
                </Text>
              </View>
              
              {/* User Info */}
              <Text className="text-xl font-semibold text-secondary-900 mb-1">
                {user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'User'}
              </Text>
              
              <Text className="text-secondary-600 mb-4">
                {user?.email}
              </Text>
              
              {user?.created_at && (
                <Text className="text-secondary-500 text-sm">
                  Member since {formatDate(user.created_at)}
                </Text>
              )}
            </View>
          </Card>

          {/* Menu Items */}
          <Card variant="elevated" padding="none" style={{ marginBottom: 24 }}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={item.title}
                className={`flex-row items-center px-6 py-4 ${index < menuItems.length - 1 ? 'border-b border-secondary-200' : ''}`}
                onPress={item.onPress}
              >
                <Ionicons name={item.icon} size={20} color="#6B7280" />
                <Text className="flex-1 ml-3 text-secondary-900 font-medium">
                  {item.title}
                </Text>
                <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
              </TouchableOpacity>
            ))}
          </Card>

          {/* App Info */}
          <Card variant="default" padding="lg" style={{ marginBottom: 24 }}>
            <View className="items-center">
              <View className="w-12 h-12 bg-primary-100 rounded-full items-center justify-center mb-3">
                <Ionicons name="qr-code" size={20} color="#3B82F6" />
              </View>
              
              <Text className="text-lg font-semibold text-secondary-900 mb-1">
                {APP_CONFIG.NAME}
              </Text>
              
              <Text className="text-secondary-600 text-sm">
                Version {APP_CONFIG.VERSION}
              </Text>
            </View>
          </Card>

          {/* Sign Out Button */}
          <Button
            title="Sign Out"
            onPress={handleSignOut}
            variant="outline"
            size="lg"
            textStyle={{ color: '#DC2626' }}
            style={{ borderColor: '#DC2626' }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;