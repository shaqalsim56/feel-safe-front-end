import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import WaveHeader from '../components/WaveHeader';
import BottomNavBar from '../components/BottomNavBar';
import { websocketService, AlertMessage } from '../services/websocket.service';

type AlertFilter = 'active' | 'closed' | 'responded' | 'myAlerts';
type QuickAccessType = 'community' | 'police' | 'fire' | 'ambulance';

interface AlertWithDistance extends AlertMessage {
  distance?: number; // in kilometers
  submittedBy?: string;
}

export default function HomeScreen() {
  const [alerts, setAlerts] = useState<AlertWithDistance[]>([
    // Mock data for demonstration
    {
      id: '1',
      type: 'panic',
      title: 'Emergency Assistance Needed',
      message: 'Medical emergency at community center',
      urgencyLevel: 'critical',
      timestamp: new Date(Date.now() - 300000).toISOString(),
      distance: 0.5,
      submittedBy: 'John Doe',
    },
    {
      id: '2',
      type: 'criminal',
      title: 'Suspicious Activity Reported',
      message: 'Unknown person lurking near school',
      urgencyLevel: 'high',
      timestamp: new Date(Date.now() - 600000).toISOString(),
      distance: 1.2,
      submittedBy: 'Jane Smith',
    },
    {
      id: '3',
      type: 'community',
      title: 'Road Closure Notice',
      message: 'Main Street closed for repairs',
      urgencyLevel: 'medium',
      timestamp: new Date(Date.now() - 900000).toISOString(),
      distance: 2.8,
      submittedBy: 'Mike Johnson',
    },
  ]);
  const [activeFilter, setActiveFilter] = useState<AlertFilter>('active');
  const [sortByDistance, setSortByDistance] = useState(false);

  useEffect(() => {
    // Initialize WebSocket connection
    const connectWebSocket = async () => {
      try {
        await websocketService.connect({
          url: 'ws://localhost:8080/ws',
          reconnectDelay: 3000,
          maxReconnectAttempts: 5,
        });
      } catch (error) {
        console.error('Failed to connect WebSocket:', error);
      }
    };

    connectWebSocket();

    // Subscribe to notifications
    const unsubscribe = websocketService.subscribe('notifications', (message: AlertMessage) => {
      const newAlert: AlertWithDistance = {
        ...message,
        distance: Math.random() * 5, // Mock distance
        submittedBy: 'Community Member',
      };
      setAlerts((prev) => [newAlert, ...prev]);
    });

    return () => {
      unsubscribe();
      websocketService.disconnect();
    };
  }, []);

  const handleQuickAccess = (type: QuickAccessType) => {
    console.log('Quick access:', type);
    // Navigate to specific alert creation or view
  };

  const getFilteredAlerts = () => {
    let filtered = alerts;

    // Filter by tab
    switch (activeFilter) {
      case 'active':
        filtered = alerts.filter(a => a.urgencyLevel === 'critical' || a.urgencyLevel === 'high');
        break;
      case 'closed':
        // Would filter closed alerts from backend
        filtered = [];
        break;
      case 'responded':
        // Would filter responded alerts from backend
        filtered = [];
        break;
      case 'myAlerts':
        // Would filter user's own alerts from backend
        filtered = alerts.slice(0, 1);
        break;
    }

    // Sort by distance if enabled
    if (sortByDistance) {
      filtered = [...filtered].sort((a, b) => (a.distance || 0) - (b.distance || 0));
    }

    return filtered;
  };

  const getTimeAgo = (timestamp: string) => {
    const seconds = Math.floor((Date.now() - new Date(timestamp).getTime()) / 1000);

    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const getUrgencyColor = (level?: string) => {
    switch (level) {
      case 'critical': return 'bg-alert';
      case 'high': return 'bg-secondary';
      case 'medium': return 'bg-tertiary';
      default: return 'bg-light-100';
    }
  };

  const renderAlert = ({ item }: { item: AlertWithDistance }) => (
    <TouchableOpacity
      className="bg-accent rounded-xl p-4 mb-3 border border-light-100"
      activeOpacity={0.7}
    >
      {/* Alert Header */}
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1 mr-3">
          <Text className="text-lg font-bold text-dark-100 mb-1">
            {item.title}
          </Text>
          <View className="flex-row items-center">
            <Text className="text-xs text-dark-200">
              By {item.submittedBy} • {getTimeAgo(item.timestamp)}
            </Text>
          </View>
        </View>

        {/* Distance Badge */}
        {item.distance !== undefined && (
          <View className="bg-primary px-3 py-1 rounded-full">
            <Text className="text-xs font-semibold text-tertiary">
              {item.distance.toFixed(1)} km
            </Text>
          </View>
        )}
      </View>

      {/* Alert Message */}
      <Text className="text-sm text-dark-200 mb-3">
        {item.message}
      </Text>

      {/* Urgency Indicator */}
      <View className="flex-row items-center">
        <View className={`w-2 h-2 rounded-full mr-2 ${getUrgencyColor(item.urgencyLevel)}`} />
        <Text className="text-xs text-dark-200 capitalize">
          {item.urgencyLevel} urgency
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-primary">
      <StatusBar style="dark" />

      {/* Wave Header */}
      <WaveHeader />

      {/* Top Header with Logo and Menu */}
      <View className="px-6 pt-4 pb-2 flex-row items-center justify-between">
        {/* Menu Icon */}
        <TouchableOpacity className="w-10 h-10 items-center justify-center">
          <Text className="text-2xl text-dark-100">☰</Text>
        </TouchableOpacity>

        {/* Logo */}
        <Image
          source={require('../assets/images/FeelSafeLogo.png')}
          className="w-16 h-16"
          resizeMode="contain"
        />

        {/* Placeholder for alignment */}
        <View className="w-10 h-10" />
      </View>

      {/* Quick Access Buttons */}
      <View className="px-4 py-4">
        <View className="flex-row justify-between">
          <TouchableOpacity
            className="bg-tertiary rounded-xl p-3 items-center justify-center"
            style={{ width: '23%' }}
            onPress={() => handleQuickAccess('community')}
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-1">🏘️</Text>
            <Text className="text-xs font-semibold text-accent text-center">Community</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-tertiary rounded-xl p-3 items-center justify-center"
            style={{ width: '23%' }}
            onPress={() => handleQuickAccess('police')}
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-1">🚓</Text>
            <Text className="text-xs font-semibold text-accent text-center">Police</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-tertiary rounded-xl p-3 items-center justify-center"
            style={{ width: '23%' }}
            onPress={() => handleQuickAccess('fire')}
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-1">🚒</Text>
            <Text className="text-xs font-semibold text-accent text-center">Fire Service</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-tertiary rounded-xl p-3 items-center justify-center"
            style={{ width: '23%' }}
            onPress={() => handleQuickAccess('ambulance')}
            activeOpacity={0.8}
          >
            <Text className="text-2xl mb-1">🚑</Text>
            <Text className="text-xs font-semibold text-accent text-center">Ambulance</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Alert Filter Tabs */}
      <View className="px-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-3">
          <TouchableOpacity
            className={`px-4 py-2 rounded-full mr-2 ${
              activeFilter === 'active' ? 'bg-tertiary' : 'bg-accent border border-light-100'
            }`}
            onPress={() => setActiveFilter('active')}
          >
            <Text className={`font-semibold ${
              activeFilter === 'active' ? 'text-accent' : 'text-dark-200'
            }`}>
              Active
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-full mr-2 ${
              activeFilter === 'closed' ? 'bg-tertiary' : 'bg-accent border border-light-100'
            }`}
            onPress={() => setActiveFilter('closed')}
          >
            <Text className={`font-semibold ${
              activeFilter === 'closed' ? 'text-accent' : 'text-dark-200'
            }`}>
              Closed
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-full mr-2 ${
              activeFilter === 'responded' ? 'bg-tertiary' : 'bg-accent border border-light-100'
            }`}
            onPress={() => setActiveFilter('responded')}
          >
            <Text className={`font-semibold ${
              activeFilter === 'responded' ? 'text-accent' : 'text-dark-200'
            }`}>
              Responded
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className={`px-4 py-2 rounded-full ${
              activeFilter === 'myAlerts' ? 'bg-tertiary' : 'bg-accent border border-light-100'
            }`}
            onPress={() => setActiveFilter('myAlerts')}
          >
            <Text className={`font-semibold ${
              activeFilter === 'myAlerts' ? 'text-accent' : 'text-dark-200'
            }`}>
              My Alerts
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Sort by Distance Toggle */}
        <TouchableOpacity
          className="flex-row items-center mb-3"
          onPress={() => setSortByDistance(!sortByDistance)}
        >
          <View className={`w-5 h-5 rounded border-2 mr-2 items-center justify-center ${
            sortByDistance ? 'bg-tertiary border-tertiary' : 'border-light-100'
          }`}>
            {sortByDistance && <Text className="text-accent text-xs font-bold">✓</Text>}
          </View>
          <Text className="text-sm text-dark-200">Sort by distance</Text>
        </TouchableOpacity>
      </View>

      {/* Alerts List */}
      <FlatList
        data={getFilteredAlerts()}
        renderItem={renderAlert}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
        ListEmptyComponent={
          <View className="bg-accent border border-light-100 rounded-xl p-8 items-center mt-4">
            <Text className="text-4xl mb-3">📭</Text>
            <Text className="text-lg font-semibold text-dark-100 mb-2">
              No {activeFilter} alerts
            </Text>
            <Text className="text-sm text-dark-200 text-center">
              {activeFilter === 'active' && 'All clear in your area'}
              {activeFilter === 'closed' && 'No closed alerts to display'}
              {activeFilter === 'responded' && 'No responded alerts yet'}
              {activeFilter === 'myAlerts' && 'You haven\'t created any alerts'}
            </Text>
          </View>
        }
      />

      {/* Bottom Navigation Bar */}
      <BottomNavBar />
    </View>
  );
}
