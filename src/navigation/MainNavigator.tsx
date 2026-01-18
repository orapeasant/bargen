import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '@/store/authStore';

// Auth screens
import LoginScreen from '@/screens/auth/LoginScreen';
import RegisterScreen from '@/screens/auth/RegisterScreen';
import ForgotPasswordScreen from '@/screens/auth/ForgotPasswordScreen';

// Main app screens
import TabNavigator from './TabNavigator';
import CreateEntityScreen from '@/screens/entities/CreateEntityScreen';
import EntityDetailScreen from '@/screens/entities/EntityDetailScreen';
import CreateBarcodeScreen from '@/screens/barcodes/CreateBarcodeScreen';
import BarcodeDetailScreen from '@/screens/barcodes/BarcodeDetailScreen';

import { RootStackParamList } from '@/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainNavigator: React.FC = () => {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = !!user;

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTintColor: '#1f2937',
          headerTitleStyle: {
            fontWeight: '600',
          },
          headerShadowVisible: false,
        }}
      >
        {!isAuthenticated ? (
          // Auth stack
          <>
            <Stack.Screen
              name="auth/login"
              component={LoginScreen}
              options={{ 
                title: 'Welcome to Bargen',
                headerShown: false 
              }}
            />
            <Stack.Screen
              name="auth/register"
              component={RegisterScreen}
              options={{ 
                title: 'Create Account',
                presentation: 'modal' 
              }}
            />
            <Stack.Screen
              name="auth/forgot-password"
              component={ForgotPasswordScreen}
              options={{ 
                title: 'Reset Password',
                presentation: 'modal' 
              }}
            />
          </>
        ) : (
          // Main app stack
          <>
            <Stack.Screen
              name="(tabs)"
              component={TabNavigator}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="entities/create"
              component={CreateEntityScreen}
              options={{
                title: 'New Entity',
                presentation: 'modal',
              }}
            />
            <Stack.Screen
              name="entities/[id]"
              component={EntityDetailScreen}
              options={{ title: 'Entity Details' }}
            />
            <Stack.Screen
              name="barcodes/create"
              component={CreateBarcodeScreen}
              options={{
                title: 'New Barcode',
                presentation: 'modal',
              }}
            />
            <Stack.Screen
              name="barcodes/[id]"
              component={BarcodeDetailScreen}
              options={{ title: 'Barcode Details' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigator;