import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import WaveHeader from '../components/WaveHeader';

type UserType = 'civilian' | 'authority';

export default function ProfileSetupScreen() {
  const router = useRouter();

  const [country, setCountry] = useState('');
  const [parish, setParish] = useState('');
  const [city, setCity] = useState('');
  const [community, setCommunity] = useState('');
  const [userType, setUserType] = useState<UserType>('civilian');

  const handleComplete = () => {
    const profileData = {
      country,
      parish,
      city,
      community,
      userType,
    };

    // Validate required fields
    if (!country || !parish || !city || !community) {
      console.log('Please fill in all required fields');
      return;
    }

    console.log('Profile Data:', profileData);

    // Navigate to main app or dashboard
    router.push('/home');
  };

  const selectUserType = (type: UserType) => {
    setUserType(type);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView className="flex-1 bg-primary">
        <StatusBar style="dark" />

        {/* Wave Header */}
        <WaveHeader />

        <View className="px-6 py-12">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-3xl font-bold text-dark-100 mb-2">Complete Your Profile</Text>
            <Text className="text-base text-dark-200">
              Help us provide you with accurate local alerts by sharing your location details
            </Text>
          </View>

          {/* User Type Selection */}
          <View className="mb-6">
            <Text className="text-lg font-bold text-dark-100 mb-3">Account Type</Text>

            <View className="flex-row gap-3 mb-6">
              <TouchableOpacity
                className={`flex-1 border-2 rounded-xl p-4 ${
                  userType === 'civilian' ? 'border-tertiary bg-tertiary bg-opacity-10' : 'border-light-100 bg-accent'
                }`}
                onPress={() => selectUserType('civilian')}
                activeOpacity={0.7}
              >
                <View className="items-center">
                  <Text className="text-3xl mb-2"></Text>
                  <Text className={`text-base font-semibold ${
                    userType === 'civilian' ? 'text-tertiary' : 'text-dark-200'
                  }`}>
                    Civilian
                  </Text>
                  <Text className="text-xs text-dark-200 text-center mt-1">
                    Community member
                  </Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                className={`flex-1 border-2 rounded-xl p-4 ${
                  userType === 'authority' ? 'border-tertiary bg-tertiary bg-opacity-10' : 'border-light-100 bg-accent'
                }`}
                onPress={() => selectUserType('authority')}
                activeOpacity={0.7}
              >
                <View className="items-center">
                  <Text className="text-3xl mb-2">🛡️</Text>
                  <Text className={`text-base font-semibold ${
                    userType === 'authority' ? 'text-tertiary' : 'text-dark-200'
                  }`}>
                    Authority
                  </Text>
                  <Text className="text-xs text-dark-200 text-center mt-1">
                    Law enforcement
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>

          {/* Location Information */}
          <View className="mb-6">
            <Text className="text-lg font-bold text-dark-100 mb-3">Location Information</Text>

            {/* Country */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-dark-200 mb-2">Country *</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Enter your country"
                placeholderTextColor="#b1babf"
                value={country}
                onChangeText={setCountry}
                autoCapitalize="words"
              />
            </View>

            {/* Parish */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-dark-200 mb-2">Parish *</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Enter your parish"
                placeholderTextColor="#b1babf"
                value={parish}
                onChangeText={setParish}
                autoCapitalize="words"
              />
            </View>

            {/* City */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-dark-200 mb-2">City/Town *</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Enter your city or town"
                placeholderTextColor="#b1babf"
                value={city}
                onChangeText={setCity}
                autoCapitalize="words"
              />
            </View>

            {/* Community */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-dark-200 mb-2">Community/District *</Text>
              <TextInput
                className="bg-accent border border-light-100 rounded-xl px-4 py-4 text-base text-dark-100"
                placeholder="Enter your community or district"
                placeholderTextColor="#b1babf"
                value={community}
                onChangeText={setCommunity}
                autoCapitalize="words"
              />
            </View>
          </View>

          {/* Info Note */}
          <View className="bg-accent border border-secondary rounded-xl p-4 mb-6">
            <Text className="text-xs text-dark-200">
              <Text className="font-bold">Note: </Text>
              This information helps us send you relevant alerts for your specific area.
              You can update these details anytime in your settings.
            </Text>
          </View>

          {/* Action Button */}
          <TouchableOpacity
            className="bg-tertiary rounded-xl py-4 items-center shadow-lg"
            onPress={handleComplete}
            activeOpacity={0.8}
          >
            <Text className="text-accent text-lg font-bold">Complete Setup</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
