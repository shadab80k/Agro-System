import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useGlobal } from '../../src/context/GlobalContext';

export default function TabLayout() {
  const { t, language, sunlightMode, isOffline, pendingSyncCount, setPendingSyncCount } = useGlobal();
  const isDark = !sunlightMode;

  const tabBarStyle = {
    backgroundColor: isDark ? '#0F1D32' : '#FFFFFF',
    borderTopColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    borderTopWidth: 1,
    height: 70,
    paddingTop: 8,
    paddingBottom: 12,
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0A1628' : '#F5F5F5' }]}>
      {/* Status Bar */}
      <View style={[styles.statusBar, { backgroundColor: isDark ? '#0F1D32' : '#FFFFFF' }]}>
        <View style={styles.statusItem}>
          <Ionicons 
            name={isOffline ? 'cloud-offline' : 'cloud-done'} 
            size={14} 
            color={isOffline ? '#EF4444' : '#4ADE80'} 
          />
          <Text style={[styles.statusText, { color: isOffline ? '#EF4444' : '#4ADE80' }]}>
            {isOffline ? t('offline') : t('online')}
          </Text>
        </View>
        {pendingSyncCount > 0 && (
          <TouchableOpacity 
            style={styles.statusItem}
            activeOpacity={0.7}
            onPress={() => {
              // Simulate syncing process
              if (!isOffline) {
                Alert.alert('Sync', language === 'hi' ? 'सिंकिंग पूर्ण हुई' : 'Sync completed successfully');
                setPendingSyncCount(0);
              } else {
                Alert.alert('Offline', language === 'hi' ? 'ऑफ़लाइन होने पर सिंक नहीं किया जा सकता' : 'Cannot sync while in offline mode');
              }
            }}
          >
            <Ionicons name="sync" size={14} color="#F59E0B" />
            <Text style={[styles.statusText, { color: '#F59E0B' }]}>
              {t('pendingSync')}: {pendingSyncCount}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: tabBarStyle,
          tabBarActiveTintColor: '#4ADE80',
          tabBarInactiveTintColor: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)',
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '500',
          },
        }}
      >
        <Tabs.Screen
          name="dashboard"
          options={{
            title: t('dashboard'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="grid" size={22} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="route"
          options={{
            title: t('route'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="navigate" size={22} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="alerts"
          options={{
            title: t('alerts'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="notifications" size={22} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: t('profile'),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person" size={22} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingTop: 50,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
  },
});
