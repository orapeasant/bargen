import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { Button, Input, Card, Loading } from '@/components/ui';
import { AuthService } from '@/services/auth';
import { useAuthStore } from '@/store/authStore';

const LoginScreen: React.FC = () => {
  const navigation = useNavigation();
  const setUser = useAuthStore((state) => state.setUser);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  
  // Form validation
  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmailLogin = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const { data, error } = await AuthService.signInWithEmail(email.trim(), password);
      
      if (error) {
        Alert.alert('Login Failed', error);
        return;
      }
      
      if (data?.user) {
        setUser(data.user);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    try {
      const { data, error } = await AuthService.signInWithGoogle();
      
      if (error) {
        Alert.alert('Google Login Failed', error);
        return;
      }
      
      // Google OAuth will redirect, so we don't need to handle the response here
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Google login failed');
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('auth/forgot-password' as never);
  };

  const handleSignUp = () => {
    navigation.navigate('auth/register' as never);
  };

  return (
    <SafeAreaView className="flex-1 bg-primary-50">
      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView className="flex-1" contentContainerStyle={{ flexGrow: 1 }}>
          <View className="flex-1 justify-center px-6 py-8">
            {/* Header */}
            <View className="items-center mb-8">
              <View className="w-16 h-16 bg-primary-600 rounded-full items-center justify-center mb-4">
                <Ionicons name="qr-code" size={32} color="white" />
              </View>
              <Text className="text-3xl font-bold text-secondary-900 mb-2">
                Bargen
              </Text>
              <Text className="text-secondary-600 text-center">
                Create and manage your barcodes with ease
              </Text>
            </View>

            {/* Login Form */}
            <Card variant="elevated" padding="lg">
              <Text className="text-xl font-semibold text-secondary-900 mb-6 text-center">
                Welcome Back
              </Text>
              
              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors({ ...errors, email: undefined });
                  }
                }}
                error={errors.email}
                secureTextEntry={false}
              />
              
              <Input
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) {
                    setErrors({ ...errors, password: undefined });
                  }
                }}
                error={errors.password}
                secureTextEntry
              />
              
              <TouchableOpacity onPress={handleForgotPassword} className="mb-6">
                <Text className="text-primary-600 text-sm text-right">
                  Forgot password?
                </Text>
              </TouchableOpacity>
              
              <Button
                title="Sign In"
                onPress={handleEmailLogin}
                loading={loading}
                disabled={loading || googleLoading}
                variant="primary"
                size="lg"
              />
              
              {/* Divider */}
              <View className="flex-row items-center my-6">
                <View className="flex-1 h-px bg-secondary-300" />
                <Text className="mx-4 text-secondary-500 text-sm">or</Text>
                <View className="flex-1 h-px bg-secondary-300" />
              </View>
              
              {/* Google Sign In */}
              <Button
                title="Continue with Google"
                onPress={handleGoogleLogin}
                loading={googleLoading}
                disabled={loading || googleLoading}
                variant="outline"
                size="lg"
              />
            </Card>

            {/* Sign Up Link */}
            <View className="flex-row justify-center mt-6">
              <Text className="text-secondary-600">
                Don't have an account?{' '}
              </Text>
              <TouchableOpacity onPress={handleSignUp}>
                <Text className="text-primary-600 font-medium">
                  Sign up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;