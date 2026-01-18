import React, { useState } from 'react';
import {
  View,
  Text,
  Alert,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button, Input, Card } from '@/components/ui';
import { AuthService } from '@/services/auth';

const ForgotPasswordScreen: React.FC = () => {
  const navigation = useNavigation();
  
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState('');

  const validateEmail = (): boolean => {
    if (!email.trim()) {
      setEmailError('Email is required');
      return false;
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Please enter a valid email address');
      return false;
    }
    
    setEmailError('');
    return true;
  };

  const handleResetPassword = async () => {
    if (!validateEmail()) return;
    
    setLoading(true);
    try {
      const { error } = await AuthService.resetPassword(email.trim());
      
      if (error) {
        Alert.alert('Reset Failed', error);
        return;
      }
      
      Alert.alert(
        'Reset Link Sent',
        'Please check your email for instructions to reset your password.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        className="flex-1" 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View className="flex-1 px-6 py-8">
          <Text className="text-2xl font-bold text-secondary-900 mb-2">
            Reset Password
          </Text>
          <Text className="text-secondary-600 mb-8">
            Enter your email address and we'll send you a link to reset your password.
          </Text>

          <Card variant="default" padding="none">
            <Input
              label="Email"
              placeholder="Enter your email address"
              value={email}
              onChangeText={(text) => {
                setEmail(text);
                if (emailError) {
                  setEmailError('');
                }
              }}
              error={emailError}
            />
            
            <Button
              title="Send Reset Link"
              onPress={handleResetPassword}
              loading={loading}
              disabled={loading}
              variant="primary"
              size="lg"
            />
          </Card>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPasswordScreen;