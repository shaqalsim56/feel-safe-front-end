import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import WaveHeader from '../components/WaveHeader';

export default function SignUpScreen() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSignUp = () => {
    // Sign up logic will be implemented here
    if (password !== confirmPassword) {
      console.log('Passwords do not match');
      return;
    }
    if (!agreedToTerms) {
      console.log('Must agree to terms');
      return;
    }
    console.log('Sign up attempt:', { fullName, email, phone, password });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView
        contentContainerClassName="flex-grow"
        className="bg-primary"
        showsVerticalScrollIndicator={false}
      >
        <StatusBar style="dark" />

        {/* Wave Header */}
        <WaveHeader />

        <View className="flex-1 justify-center px-8 py-12">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-4xl font-bold text-dark-100 mb-2">Create Account</Text>
            <Text className="text-lg text-dark-200">Join your community alert network</Text>
          </View>

          {/* Form */}
          <View className="mb-6">
            {/* Full Name Input */}
            <View className="mb-5">
              <Text className="text-sm font-medium text-dark-200 mb-2">Full Name</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Enter your full name"
                placeholderTextColor="#b1babf"
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
                autoComplete="name"
              />
            </View>

            {/* Email Input */}
            <View className="mb-5">
              <Text className="text-sm font-medium text-dark-200 mb-2">Email Address</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Enter your email"
                placeholderTextColor="#b1babf"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>

            {/* Phone Number Input */}
            <View className="mb-5">
              <Text className="text-sm font-medium text-dark-200 mb-2">Phone Number</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Enter your phone number"
                placeholderTextColor="#b1babf"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                autoComplete="tel"
              />
            </View>

            {/* Password Input */}
            <View className="mb-5">
              <Text className="text-sm font-medium text-dark-200 mb-2">Password</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Create a password"
                placeholderTextColor="#b1babf"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoComplete="password-new"
              />
            </View>

            {/* Confirm Password Input */}
            <View className="mb-5">
              <Text className="text-sm font-medium text-dark-200 mb-2">Confirm Password</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Confirm your password"
                placeholderTextColor="#b1babf"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
                autoCapitalize="none"
                autoComplete="password-new"
              />
            </View>

            {/* Terms and Conditions */}
            <TouchableOpacity
              className="flex-row items-center mb-6"
              onPress={() => setAgreedToTerms(!agreedToTerms)}
              activeOpacity={0.7}
            >
              <View className={`w-6 h-6 rounded border-2 mr-3 items-center justify-center ${agreedToTerms ? 'bg-alert border-alert' : 'border-light-100 bg-accent'}`}>
                {agreedToTerms && <Text className="text-accent text-xs font-bold">✓</Text>}
              </View>
              <Text className="text-sm text-dark-200 flex-1">
                I agree to the{' '}
                <Text className="text-alert font-medium">Terms of Service</Text>
                {' '}and{' '}
                <Text className="text-alert font-medium">Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            {/* Sign Up Button */}
            <TouchableOpacity
              className="bg-tertiary rounded-xl py-4 items-center shadow-lg mb-8"
              onPress={handleSignUp}
              activeOpacity={0.8}
            >
              <Text className="text-accent text-lg font-bold">Create Account</Text>
            </TouchableOpacity>
          </View>

          {/* Login Link */}
          <View className="flex-row justify-center items-center">
            <Text className="text-dark-200 text-base">Already have an account? </Text>
            <Link href="/login" asChild>
              <TouchableOpacity>
                <Text className="text-alert font-bold text-base">Sign In</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
